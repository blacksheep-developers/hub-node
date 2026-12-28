import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { test } from 'node:test';
import { BlackSheepHub, HubError, verifyWebhook } from '../index.js';
import { every } from './every.mjs';
import { examples } from './examples.mjs';
import * as samples from './samples.mjs';

const baseUrl = process.env.HUB_TEST_URL;
const client = (apiKey = 'bsk_test_full') => new BlackSheepHub({ apiKey, baseUrl });
const hub = client();

/** @param {() => unknown} call @returns {Promise<HubError>} */
async function refused(call) {
  try { await call(); } catch (error) {
    assert.ok(error instanceof HubError);
    return error;
  }
  return assert.fail('it was not refused');
}

test('every call', async () => {
  await every(hub);
  await every(client('bsk_test_empty'));
});

test('the code we show', async (t) => {
  t.mock.method(console, 'log', () => {}); // its words upset Node 20's test runner
  samples.connect();
  await examples(hub);
  for (const show of [samples.read, samples.write, samples.errors, samples.buy]) { await show(hub); }
});

test('pages', async () => {
  /** @type {number[]} */
  const ids = [];
  for await (const contact of hub.contacts.all({ limit: 2 })) { ids.push(contact.id); }
  assert.deepEqual(ids, [1, 2, 3, 4, 5]);
});

test('left out and emptied are different', async () => {
  const made = await hub.contacts.create({ first_name: 'Zoë', email: null });
  assert.equal(made.first_name, 'Zoë');
  assert.equal(made.email, null);
  assert.ok(made.phone);
  assert.equal((await hub.contacts.update(3, { phone: null })).phone, null);
});

test('refusal', async () => {
  const error = await refused(() => hub.contacts.get(404));
  assert.deepEqual([error.status, error.code, error.field, error.requestId],
    [404, 'not_found', 'contact_id', 'req_mock']);
  assert.equal((await refused(() => client('wrong').contacts.get(7))).code, 'unauthenticated');
});

test('tries again only when safe', async () => {
  assert.ok((await hub.contacts.get(429)).id);
  assert.equal((await hub.contacts.create({ first_name: 'Flaky' })).first_name, 'Flaky');
  assert.equal((await refused(() => hub.contacts.delete(502))).message, 'try 1');
});

test('cannot reach it', async () => {
  const away = new BlackSheepHub({ apiKey: 'bsk_test_x', baseUrl: 'http://127.0.0.1:1', maxRetries: 0 });
  const error = await refused(() => away.contacts.get(7));
  assert.deepEqual([error.status, error.code], [0, 'connection']);
});

test('webhook', async (t) => {
  t.mock.method(console, 'log', () => {});
  const body = JSON.stringify({ id: 'evt_1', type: 'contact.created', occurred_at: '2027-03-04T15:30:00Z', data: { id: 7 } });
  /** @param {number} at */
  const sign = (at) => `t=${at},v1=${createHmac('sha256', 'whsec').update(`${at}.${body}`).digest('hex')}`;
  const now = Math.floor(Date.now() / 1000);
  assert.equal(samples.webhook(Buffer.from(body), sign(now), 'whsec').type, 'contact.created');
  assert.equal(verifyWebhook(body, sign(now), 'whsec').data.id, 7);
  for (const [payload, signature] of [[`${body} `, sign(now)], [body, sign(now - 600)], [body, '']]) {
    assert.equal((await refused(() => verifyWebhook(payload, signature, 'whsec'))).code, 'bad_signature');
  }
});
