# The Black Sheep Hub API for Node.js

Work with one StepStone agent's CRM: contacts, tasks, deals, appointments, campaigns and lead lists.

[Documentation](https://theblacksheephub.com/developers/docs) · [Get a key](https://theblacksheephub.com/developers)

## Install

```bash
npm install blacksheep-hub
```

Needs Node.js 18 or newer.

## Use it

```js
import { BlackSheepHub, HubError, verifyWebhook } from 'blacksheep-hub';

const hub = new BlackSheepHub(process.env.HUB_API_KEY ?? '');

for await (const contact of hub.contacts.all({ q: 'Garcia' })) {
  console.log(contact.first_name, contact.phone);
}
```

A `bsk_test_` key works with made-up data. A `bsk_live_` key works with the agent's real CRM, once the agent and StepStone have approved your app. Keep keys on your server, never in a web page or a phone app.

## Add and change

```js
const contact = await hub.contacts.create({ first_name: 'Ana', email: 'ana@example.com' });
await hub.tasks.create({ title: 'Call Ana', contact_id: contact.id, due_date: '2027-03-04' });
await hub.contacts.update(contact.id, { city: 'Waco', phone: null }); // null empties a value
```

## Errors

```js
try {
  await hub.contacts.get(404);
} catch (error) {
  if (!(error instanceof HubError)) { throw error; }
  console.log(error.status, error.code, error.message, error.requestId);
}
```

Calls that are safe to repeat are tried up to two more times when the Hub is busy or cannot be reached.

## Buying leads

```js
const idempotencyKey = 'order-1042'; // your own order number: send it again if you retry
const order = await hub.lists.buy(7, { max_leads: 10 }, { idempotencyKey });
console.log(order.bought, order.cost_cents);
```

This spends the agent's money. The key makes sure one order is placed once, however many times you send it.

## Webhooks

```js
// body: the raw request body. signature: the Hub-Signature header.
const event = verifyWebhook(body, signature, secret);
console.log(event.type, event.data.id);
```

An error here means the notice did not come from the Hub: answer 400 and ignore it.

## Changing this library

It is made from the API's own description, so changes made here are overwritten. Tell us about a problem in Issues. MIT license.
