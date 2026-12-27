'use strict';
const crypto = require('node:crypto');

const VERSION = '1.0.0';
const BASE_URL = 'https://theblacksheephub.com/api/developer/v1';

/** The API said no, or could not be reached (then `status` is 0 and `code` is `connection`). */
class HubError extends Error {
  constructor(message, { status = 0, code = 'connection', field = null, requestId = null, cause } = {}) {
    super(message, cause ? { cause } : undefined);
    this.name = 'HubError';
    this.status = status;
    this.code = code;
    this.field = field;
    this.requestId = requestId;
  }
}

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

class Http {
  constructor(options) {
    const o = typeof options === 'string' ? { apiKey: options } : options || {};
    if (!o.apiKey) { throw new TypeError('Pass your API key: new BlackSheepHub("bsk_test_...")'); }
    this.apiKey = o.apiKey;
    this.baseUrl = (o.baseUrl || BASE_URL).replace(/\/+$/, '');
    this.timeout = o.timeout ?? 30000;
    this.maxRetries = o.maxRetries ?? 2;
    this.fetch = o.fetch || globalThis.fetch;
  }

  async send(method, path, { query, body, key } = {}) {
    const url = new URL(this.baseUrl + path);
    for (const [name, value] of Object.entries(query || {})) {
      if (value === undefined || value === null) { continue; }
      url.searchParams.set(name, value instanceof Date ? value.toISOString() : String(value));
    }
    const headers = {
      Authorization: `Bearer ${this.apiKey}`, Accept: 'application/json',
      'User-Agent': `blacksheep-hub-node/${VERSION}`,
    };
    if (body !== undefined) { headers['Content-Type'] = 'application/json'; }
    if (key) { headers['Idempotency-Key'] = key; }
    const repeatable = method === 'GET' || method === 'PATCH' || Boolean(key);
    for (let tried = 0; ; tried += 1) {
      const last = tried >= this.maxRetries;
      let response;
      let text;
      try {
        response = await this.fetch(url, {
          method, headers, redirect: 'error',
          body: body === undefined ? undefined : JSON.stringify(body),
          signal: AbortSignal.timeout(this.timeout),
        });
        text = await response.text();
      } catch (cause) {
        if (last || !repeatable) { throw new HubError('Could not reach the Black Sheep Hub.', { cause }); }
        await sleep(500 * 2 ** tried);
        continue;
      }
      if (response.ok) { return text ? JSON.parse(text) : undefined; }
      const wait = Number(response.headers.get('retry-after')) || 0;
      const again = [429, 503].includes(response.status) || (repeatable && [502, 504].includes(response.status));
      if (again && !last && wait <= 60) {
        await sleep(wait ? wait * 1000 : 500 * 2 ** tried);
        continue;
      }
      let error = {};
      try { error = JSON.parse(text).error || {}; } catch { /* not ours: a proxy's page */ }
      throw new HubError(error.message || `The Black Sheep Hub answered ${response.status}.`, {
        status: response.status, code: error.code || 'server_error', field: error.field ?? null,
        requestId: error.request_id || response.headers.get('x-request-id'),
      });
    }
  }

  /** Every row of a paged list, asking for the next page only when it is needed. */
  async* pages(path, query) {
    let cursor;
    do {
      const page = await this.send('GET', path, { query: { ...query, cursor } });
      yield* page.data;
      cursor = page.next_cursor;
    } while (cursor);
  }
}

const newKey = () => crypto.randomUUID();
const id = (value) => encodeURIComponent(String(value));

/**
 * Check that a webhook came from the Hub, and read it.
 * `payload` is the raw request body, before any JSON parsing. Throws HubError when it is not ours.
 */
function verifyWebhook(payload, signature, secret, { tolerance = 300, now = Date.now() } = {}) {
  const parts = Object.fromEntries(String(signature || '').split(',').map((p) => {
    const at = p.indexOf('=');
    return [p.slice(0, at).trim(), p.slice(at + 1)];
  }));
  const bad = (why) => new HubError(why, { code: 'bad_signature' });
  if (!/^\d+$/.test(parts.t || '') || !parts.v1) { throw bad('The Hub-Signature header is missing or not readable.'); }
  const body = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
  const want = crypto.createHmac('sha256', secret).update(`${parts.t}.`).update(body).digest();
  const given = Buffer.from(parts.v1, 'hex');
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) { throw bad('The signature does not match.'); }
  if (Math.abs(now / 1000 - Number(parts.t)) > tolerance) { throw bad('The webhook is too old.'); }
  return JSON.parse(body.toString('utf8'));
}

module.exports = { BASE_URL, Http, HubError, VERSION, id, newKey, verifyWebhook };
