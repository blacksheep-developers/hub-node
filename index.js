'use strict';
// Made by sdks/generate.py from the API description. Change that, not this.
const { Http, HubError, VERSION, id, newKey, verifyWebhook } = require('./runtime.js');

class Account {
  #http;
  constructor(http) { this.#http = http; }
  me() { return this.#http.send('GET', '/me'); }
  profile() { return this.#http.send('GET', '/profile'); }
}

class Contacts {
  #http;
  constructor(http) { this.#http = http; }
  list(query = {}) { return this.#http.send('GET', '/contacts', { query }); }
  all(query = {}) { return this.#http.pages('/contacts', query); }
  create(body, options = {}) { return this.#http.send('POST', '/contacts', { body, key: options.idempotencyKey || newKey() }); }
  get(contactId) { return this.#http.send('GET', `/contacts/${id(contactId)}`); }
  update(contactId, body) { return this.#http.send('PATCH', `/contacts/${id(contactId)}`, { body }); }
  delete(contactId) { return this.#http.send('DELETE', `/contacts/${id(contactId)}`); }
  merge(contactId, body) { return this.#http.send('POST', `/contacts/${id(contactId)}/merge`, { body }); }
}

class Groups {
  #http;
  constructor(http) { this.#http = http; }
  list() { return this.#http.send('GET', '/groups'); }
  create(body, options = {}) { return this.#http.send('POST', '/groups', { body, key: options.idempotencyKey || newKey() }); }
  get(groupId) { return this.#http.send('GET', `/groups/${id(groupId)}`); }
  delete(groupId) { return this.#http.send('DELETE', `/groups/${id(groupId)}`); }
  addContacts(groupId, body, options = {}) { return this.#http.send('POST', `/groups/${id(groupId)}/contacts`, { body, key: options.idempotencyKey || newKey() }); }
  removeContact(groupId, contactId) { return this.#http.send('DELETE', `/groups/${id(groupId)}/contacts/${id(contactId)}`); }
}

class Messages {
  #http;
  constructor(http) { this.#http = http; }
  list(contactId, query = {}) { return this.#http.send('GET', `/contacts/${id(contactId)}/messages`, { query }); }
  all(contactId, query = {}) { return this.#http.pages(`/contacts/${id(contactId)}/messages`, query); }
  send(contactId, body, options = {}) { return this.#http.send('POST', `/contacts/${id(contactId)}/messages`, { body, key: options.idempotencyKey || newKey() }); }
}

class Notes {
  #http;
  constructor(http) { this.#http = http; }
  list(contactId) { return this.#http.send('GET', `/contacts/${id(contactId)}/notes`); }
  create(contactId, body, options = {}) { return this.#http.send('POST', `/contacts/${id(contactId)}/notes`, { body, key: options.idempotencyKey || newKey() }); }
}

class Tasks {
  #http;
  constructor(http) { this.#http = http; }
  list(query = {}) { return this.#http.send('GET', '/tasks', { query }); }
  all(query = {}) { return this.#http.pages('/tasks', query); }
  create(body, options = {}) { return this.#http.send('POST', '/tasks', { body, key: options.idempotencyKey || newKey() }); }
  people() { return this.#http.send('GET', '/tasks/people'); }
  get(taskId) { return this.#http.send('GET', `/tasks/${id(taskId)}`); }
  update(taskId, body) { return this.#http.send('PATCH', `/tasks/${id(taskId)}`, { body }); }
  delete(taskId) { return this.#http.send('DELETE', `/tasks/${id(taskId)}`); }
}

class Reminders {
  #http;
  constructor(http) { this.#http = http; }
  list(query = {}) { return this.#http.send('GET', '/reminders', { query }); }
  all(query = {}) { return this.#http.pages('/reminders', query); }
  create(body, options = {}) { return this.#http.send('POST', '/reminders', { body, key: options.idempotencyKey || newKey() }); }
  get(reminderId) { return this.#http.send('GET', `/reminders/${id(reminderId)}`); }
  update(reminderId, body) { return this.#http.send('PATCH', `/reminders/${id(reminderId)}`, { body }); }
  delete(reminderId) { return this.#http.send('DELETE', `/reminders/${id(reminderId)}`); }
}

class Pipelines {
  #http;
  constructor(http) { this.#http = http; }
  list() { return this.#http.send('GET', '/pipelines'); }
}

class Deals {
  #http;
  constructor(http) { this.#http = http; }
  list(query = {}) { return this.#http.send('GET', '/deals', { query }); }
  all(query = {}) { return this.#http.pages('/deals', query); }
  create(body, options = {}) { return this.#http.send('POST', '/deals', { body, key: options.idempotencyKey || newKey() }); }
  get(dealId) { return this.#http.send('GET', `/deals/${id(dealId)}`); }
  update(dealId, body) { return this.#http.send('PATCH', `/deals/${id(dealId)}`, { body }); }
  delete(dealId) { return this.#http.send('DELETE', `/deals/${id(dealId)}`); }
}

class Appointments {
  #http;
  constructor(http) { this.#http = http; }
  list(query = {}) { return this.#http.send('GET', '/appointments', { query }); }
  all(query = {}) { return this.#http.pages('/appointments', query); }
  create(body, options = {}) { return this.#http.send('POST', '/appointments', { body, key: options.idempotencyKey || newKey() }); }
  get(appointmentId) { return this.#http.send('GET', `/appointments/${id(appointmentId)}`); }
  move(appointmentId, body) { return this.#http.send('PATCH', `/appointments/${id(appointmentId)}`, { body }); }
  cancel(appointmentId, options = {}) { return this.#http.send('POST', `/appointments/${id(appointmentId)}/cancel`, { key: options.idempotencyKey || newKey() }); }
}

class Campaigns {
  #http;
  constructor(http) { this.#http = http; }
  list() { return this.#http.send('GET', '/campaigns'); }
  listContacts(campaignId, query = {}) { return this.#http.send('GET', `/campaigns/${id(campaignId)}/contacts`, { query }); }
  listContactsAll(campaignId, query = {}) { return this.#http.pages(`/campaigns/${id(campaignId)}/contacts`, query); }
  addContact(campaignId, body, options = {}) { return this.#http.send('POST', `/campaigns/${id(campaignId)}/contacts`, { body, key: options.idempotencyKey || newKey() }); }
  stopContact(campaignId, contactId) { return this.#http.send('DELETE', `/campaigns/${id(campaignId)}/contacts/${id(contactId)}`); }
}

class Lists {
  #http;
  constructor(http) { this.#http = http; }
  list() { return this.#http.send('GET', '/lists'); }
  listContacts(listId, query = {}) { return this.#http.send('GET', `/lists/${id(listId)}/contacts`, { query }); }
  listContactsAll(listId, query = {}) { return this.#http.pages(`/lists/${id(listId)}/contacts`, query); }
  buy(listId, body, options = {}) { return this.#http.send('POST', `/lists/${id(listId)}/buy`, { body, key: options.idempotencyKey || newKey() }); }
}

class Homes {
  #http;
  constructor(http) { this.#http = http; }
  analyzeDeal(body) { return this.#http.send('POST', '/deal-analysis', { body }); }
  getPropertyRecord(body) { return this.#http.send('POST', '/property-record', { body }); }
}

class Reports {
  #http;
  constructor(http) { this.#http = http; }
  kpis(query = {}) { return this.#http.send('GET', '/reports/kpis', { query }); }
  marketing(query = {}) { return this.#http.send('GET', '/reports/marketing', { query }); }
  mailCampaigns(query = {}) { return this.#http.send('GET', '/mail-campaigns', { query }); }
  mailCampaignsAll(query = {}) { return this.#http.pages('/mail-campaigns', query); }
  mailCampaign(campaignId) { return this.#http.send('GET', `/mail-campaigns/${id(campaignId)}`); }
}

class Transactions {
  #http;
  constructor(http) { this.#http = http; }
  list(query = {}) { return this.#http.send('GET', '/transactions', { query }); }
  all(query = {}) { return this.#http.pages('/transactions', query); }
}

class Events {
  #http;
  constructor(http) { this.#http = http; }
  list() { return this.#http.send('GET', '/events'); }
}

class Classes {
  #http;
  constructor(http) { this.#http = http; }
  list() { return this.#http.send('GET', '/classes'); }
}

class Webhooks {
  #http;
  constructor(http) { this.#http = http; }
  list() { return this.#http.send('GET', '/webhooks'); }
  create(body) { return this.#http.send('POST', '/webhooks', { body }); }
  delete(webhookId) { return this.#http.send('DELETE', `/webhooks/${id(webhookId)}`); }
  enable(webhookId) { return this.#http.send('POST', `/webhooks/${id(webhookId)}/enable`); }
  test(webhookId, options = {}) { return this.#http.send('POST', `/webhooks/${id(webhookId)}/test`, { key: options.idempotencyKey || newKey() }); }
  deliveries(webhookId, query = {}) { return this.#http.send('GET', `/webhooks/${id(webhookId)}/deliveries`, { query }); }
  deliveriesAll(webhookId, query = {}) { return this.#http.pages(`/webhooks/${id(webhookId)}/deliveries`, query); }
}

class BlackSheepHub {
  constructor(options) {
    const http = new Http(options);
    this.account = new Account(http);
    this.contacts = new Contacts(http);
    this.groups = new Groups(http);
    this.messages = new Messages(http);
    this.notes = new Notes(http);
    this.tasks = new Tasks(http);
    this.reminders = new Reminders(http);
    this.pipelines = new Pipelines(http);
    this.deals = new Deals(http);
    this.appointments = new Appointments(http);
    this.campaigns = new Campaigns(http);
    this.lists = new Lists(http);
    this.homes = new Homes(http);
    this.reports = new Reports(http);
    this.transactions = new Transactions(http);
    this.events = new Events(http);
    this.classes = new Classes(http);
    this.webhooks = new Webhooks(http);
  }
}

exports.BlackSheepHub = BlackSheepHub;
exports.HubError = HubError;
exports.VERSION = VERSION;
exports.verifyWebhook = verifyWebhook;
