// The code shown in the README and at theblacksheephub.com/developers/docs. Tested with the rest.
import { BlackSheepHub, HubError, verifyWebhook } from '../index.js';

export function connect() {
  // sample: connect
  const hub = new BlackSheepHub(process.env.HUB_API_KEY ?? '');
  // sample end
  return hub;
}

/** @param {BlackSheepHub} hub */
export async function read(hub) {
  // sample: read
  for await (const contact of hub.contacts.all({ q: 'Garcia' })) {
    console.log(contact.first_name, contact.phone);
  }
  // sample end
}

/** @param {BlackSheepHub} hub */
export async function write(hub) {
  // sample: write
  const contact = await hub.contacts.create({ first_name: 'Ana', email: 'ana@example.com' });
  await hub.tasks.create({ title: 'Call Ana', contact_id: contact.id, due_date: '2027-03-04' });
  await hub.contacts.update(contact.id, { city: 'Waco', phone: null }); // null empties a value
  // sample end
}

/** @param {BlackSheepHub} hub */
export async function errors(hub) {
  // sample: errors
  try {
    await hub.contacts.get(404);
  } catch (error) {
    if (!(error instanceof HubError)) { throw error; }
    console.log(error.status, error.code, error.message, error.requestId);
  }
  // sample end
}

/** @param {BlackSheepHub} hub */
export async function buy(hub) {
  // sample: buy
  const idempotencyKey = 'order-1042'; // your own order number: send it again if you retry
  const order = await hub.lists.buy(7, { max_leads: 10 }, { idempotencyKey });
  console.log(order.bought, order.cost_cents);
  // sample end
}

/** @param {Buffer} body @param {string} signature @param {string} secret */
export function webhook(body, signature, secret) {
  // sample: webhook
  // body: the raw request body. signature: the Hub-Signature header.
  const event = verifyWebhook(body, signature, secret);
  console.log(event.type, event.data.id);
  // sample end
  return event;
}
