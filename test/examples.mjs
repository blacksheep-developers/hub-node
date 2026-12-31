// Made by sdks/generate.py from the API description. Change that, not this.

/** @param {import('../index.js').BlackSheepHub} hub */
export async function examples(hub) {
  {
    // all reads every page. list reads one.
    for await (const contact of hub.contacts.all()) {
      console.log(contact.id, contact.first_name);
    }
  }
  {
    const contact = await hub.contacts.create({
      first_name: 'Ana',
      last_name: 'Garcia',
      email: 'ana@example.com',
    });
    console.log(contact.id, contact.first_name);
  }
  {
    const contact = await hub.contacts.get(4021);
    console.log(contact.id, contact.first_name);
  }
  {
    const contact = await hub.contacts.update(4021, { last_name: 'Garcia' });
    console.log(contact.id, contact.first_name);
  }
  {
    await hub.contacts.delete(4021);
  }
  {
    const contact = await hub.contacts.merge(4021, { duplicate_id: 4022 });
    console.log(contact.id, contact.first_name);
  }
  {
    const { data } = await hub.groups.list();
    for (const group of data) {
      console.log(group.id, group.name);
    }
  }
  {
    const group = await hub.groups.create({
      name: 'Spring sellers',
      description: 'Ask about the roof',
    });
    console.log(group.id, group.name);
  }
  {
    const group = await hub.groups.get(7);
    console.log(group.id, group.name);
  }
  {
    await hub.groups.delete(7);
  }
  {
    const group = await hub.groups.addContacts(7, { contact_ids: [4021] });
    console.log(group.id, group.name);
  }
  {
    await hub.groups.removeContact(7, 4021);
  }
  {
    const { data } = await hub.notes.list(4021);
    for (const note of data) {
      console.log(note.id, note.text);
    }
  }
  {
    const note = await hub.notes.create(4021, { text: 'Left a voicemail', pinned: false });
    console.log(note.id, note.text);
  }
  {
    // all reads every page. list reads one.
    for await (const message of hub.messages.all(4021)) {
      console.log(message.id, message.text);
    }
  }
  {
    const message = await hub.messages.send(4021, { channel: 'text', text: 'Is Thursday at 2 still good?' }, { idempotencyKey: 'order-1042' });
    console.log(message.id, message.text);
  }
  {
    // all reads every page. list reads one.
    for await (const task of hub.tasks.all()) {
      console.log(task.id, task.title);
    }
  }
  {
    const task = await hub.tasks.create({
      title: 'Call Ana',
      description: 'Ask about the roof',
      due_date: '2027-03-04',
    });
    console.log(task.id, task.title);
  }
  {
    const { data } = await hub.tasks.people();
    for (const person of data) {
      console.log(person.id, person.name);
    }
  }
  {
    const task = await hub.tasks.get(7);
    console.log(task.id, task.title);
  }
  {
    const task = await hub.tasks.update(7, { description: 'Ask about the roof' });
    console.log(task.id, task.title);
  }
  {
    await hub.tasks.delete(7);
  }
  {
    // all reads every page. list reads one.
    for await (const reminder of hub.reminders.all()) {
      console.log(reminder.id, reminder.title);
    }
  }
  {
    const reminder = await hub.reminders.create({
      title: 'Call Ana',
      remind_at: '2027-03-04T14:30:00-06:00',
      description: 'Ask about the roof',
      contact_id: 4021,
    });
    console.log(reminder.id, reminder.title);
  }
  {
    const reminder = await hub.reminders.get(7);
    console.log(reminder.id, reminder.title);
  }
  {
    const reminder = await hub.reminders.update(7, { title: 'Call Ana' });
    console.log(reminder.id, reminder.title);
  }
  {
    await hub.reminders.delete(7);
  }
  {
    const { data } = await hub.pipelines.list();
    for (const pipeline of data) {
      console.log(pipeline.id, pipeline.name);
    }
  }
  {
    // all reads every page. list reads one.
    for await (const deal of hub.deals.all()) {
      console.log(deal.id, deal.title);
    }
  }
  {
    const deal = await hub.deals.create({
      title: '100 Sample St',
      description: 'Listing for Ana Garcia',
      deal_type: 'Listing',
    });
    console.log(deal.id, deal.title);
  }
  {
    const deal = await hub.deals.get(7);
    console.log(deal.id, deal.title);
  }
  {
    const deal = await hub.deals.update(7, { description: 'Listing for Ana Garcia' });
    console.log(deal.id, deal.title);
  }
  {
    await hub.deals.delete(7);
  }
  {
    // all reads every page. list reads one.
    for await (const appointment of hub.appointments.all()) {
      console.log(appointment.id, appointment.status);
    }
  }
  {
    const appointment = await hub.appointments.create({
      contact_id: 4021,
      starts_at: '2027-03-04T14:30:00-06:00',
      place: '100 Sample St',
      note: 'Bring the listing packet',
    });
    console.log(appointment.id, appointment.status);
  }
  {
    const appointment = await hub.appointments.get(7);
    console.log(appointment.id, appointment.status);
  }
  {
    const appointment = await hub.appointments.move(7, { starts_at: '2027-03-04T14:30:00-06:00' });
    console.log(appointment.id, appointment.status);
  }
  {
    const appointment = await hub.appointments.cancel(7);
    console.log(appointment.id, appointment.status);
  }
  {
    const { data } = await hub.campaigns.list();
    for (const campaign of data) {
      console.log(campaign.id, campaign.name);
    }
  }
  {
    // listContactsAll reads every page. listContacts reads one.
    for await (const member of hub.campaigns.listContactsAll(7)) {
      console.log(member.contact_id, member.status);
    }
  }
  {
    const member = await hub.campaigns.addContact(7, { contact_id: 4021 });
    console.log(member.contact_id, member.status);
  }
  {
    await hub.campaigns.stopContact(7, 4021);
  }
  {
    const { data } = await hub.lists.list();
    for (const leadList of data) {
      console.log(leadList.id, leadList.name);
    }
  }
  {
    // listContactsAll reads every page. listContacts reads one.
    for await (const contact of hub.lists.listContactsAll(7)) {
      console.log(contact.id, contact.first_name);
    }
  }
  {
    const order = await hub.lists.buy(7, { max_leads: 10 }, { idempotencyKey: 'order-1042' });
    console.log(order.bought, order.cost_cents);
  }
  {
    const analysis = await hub.homes.analyzeDeal({
      address: '100 Sample St, Austin, TX 78701',
      price_cents: 17000000,
      arv_cents: 41000000,
    });
    console.log(analysis.best_plan, analysis.condition);
  }
  {
    const record = await hub.homes.getPropertyRecord({ address: '100 Sample St, Austin, TX 78701', zip: '78701' });
    console.log(record.owner_name, record.year_built);
  }
  {
    const me = await hub.account.me();
    console.log(me.app, me.mode);
  }
  {
    const profile = await hub.account.profile();
    console.log(profile.name, profile.email);
  }
  {
    // all reads every page. list reads one.
    for await (const transaction of hub.transactions.all()) {
      console.log(transaction.id, transaction.status);
    }
  }
  {
    const { data } = await hub.events.list();
    for (const hubEvent of data) {
      console.log(hubEvent.id, hubEvent.title);
    }
  }
  {
    const { data } = await hub.classes.list();
    for (const ceClass of data) {
      console.log(ceClass.id, ceClass.name);
    }
  }
  {
    const report = await hub.reports.kpis();
    console.log(report.from_month, report.to_month);
  }
  {
    const { data } = await hub.reports.marketing();
    for (const row of data) {
      console.log(row.name, row.profit_cents);
    }
  }
  {
    // mailCampaignsAll reads every page. mailCampaigns reads one.
    for await (const mailCampaign of hub.reports.mailCampaignsAll()) {
      console.log(mailCampaign.name, mailCampaign.responses);
    }
  }
  {
    const mailCampaign = await hub.reports.mailCampaign(7);
    console.log(mailCampaign.name, mailCampaign.responses);
  }
  {
    const { data } = await hub.webhooks.list();
    for (const webhook of data) {
      console.log(webhook.id, webhook.status);
    }
  }
  {
    const webhook = await hub.webhooks.create({
      url: 'https://example.com/hub-webhook',
      events: ['contact.created', 'task.completed'],
    });
    console.log(webhook.id, webhook.secret);
  }
  {
    await hub.webhooks.delete(7);
  }
  {
    const webhook = await hub.webhooks.enable(7);
    console.log(webhook.id, webhook.status);
  }
  {
    const ping = await hub.webhooks.test(7);
    console.log(ping.event_id);
  }
  {
    // deliveriesAll reads every page. deliveries reads one.
    for await (const delivery of hub.webhooks.deliveriesAll(7)) {
      console.log(delivery.event, delivery.status);
    }
  }
}
