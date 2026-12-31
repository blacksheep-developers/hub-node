// Made by sdks/generate.py from the API description. Change that, not this.

/** @param {import('../index.js').BlackSheepHub} hub */
export async function every(hub) {
  await hub.contacts.list({"limit": 7, "cursor": "0", "email": "Zoë & Co", "phone": "Zoë & Co", "q": "Zoë & Co", "updated_since": "2027-03-04T15:30:00-06:00", "group_id": 7});
  for await (const _ of hub.contacts.all({"limit": 7, "email": "Zoë & Co", "phone": "Zoë & Co", "q": "Zoë & Co", "updated_since": "2027-03-04T15:30:00-06:00", "group_id": 7})) { /* read */ }
  await hub.contacts.create({"last_name": "Zoë & Co", "email": "Zoë & Co", "phone": "Zoë & Co", "phone_secondary": "Zoë & Co", "company": "Zoë & Co", "job_title": "Zoë & Co", "address": "Zoë & Co", "city": "Zoë & Co", "state": "Zoë & Co", "zip": "Zoë & Co", "country": "Zoë & Co", "source": "Zoë & Co", "marketing_channel": "Zoë & Co", "marketing_campaign": "Zoë & Co", "notes": "Zoë & Co", "type": "Zoë & Co", "stage": "prospect", "tags": ["Zoë & Co"], "do_not_contact": true, "text_opt_out": true, "email_opt_out": true, "first_name": "Zoë & Co"});
  await hub.contacts.get(7);
  await hub.contacts.update(7, {"last_name": "Zoë & Co", "email": "Zoë & Co", "phone": "Zoë & Co", "phone_secondary": "Zoë & Co", "company": "Zoë & Co", "job_title": "Zoë & Co", "address": "Zoë & Co", "city": "Zoë & Co", "state": "Zoë & Co", "zip": "Zoë & Co", "country": "Zoë & Co", "source": "Zoë & Co", "marketing_channel": "Zoë & Co", "marketing_campaign": "Zoë & Co", "notes": "Zoë & Co", "type": "Zoë & Co", "stage": "prospect", "tags": ["Zoë & Co"], "do_not_contact": true, "text_opt_out": true, "email_opt_out": true, "first_name": "Zoë & Co", "add_tags": ["Zoë & Co"], "remove_tags": ["Zoë & Co"]});
  await hub.contacts.delete(7);
  await hub.contacts.merge(7, {"duplicate_id": 7});
  await hub.groups.list();
  await hub.groups.create({"name": "Zoë & Co", "description": "Zoë & Co"});
  await hub.groups.get(7);
  await hub.groups.delete(7);
  await hub.groups.addContacts(7, {"contact_ids": [7]});
  await hub.groups.removeContact(7, 7);
  await hub.notes.list(7);
  await hub.notes.create(7, {"text": "Zoë & Co", "pinned": true});
  await hub.messages.list(7, {"limit": 7, "cursor": "0"});
  for await (const _ of hub.messages.all(7, {"limit": 7})) { /* read */ }
  await hub.messages.send(7, {"channel": "text", "text": "Zoë & Co", "subject": "Zoë & Co"});
  await hub.tasks.list({"limit": 7, "cursor": "0", "status": "pending", "contact_id": 7, "due_before": "2027-03-04"});
  for await (const _ of hub.tasks.all({"limit": 7, "status": "pending", "contact_id": 7, "due_before": "2027-03-04"})) { /* read */ }
  await hub.tasks.create({"description": "Zoë & Co", "due_date": "2027-03-04", "due_time": "Zoë & Co", "priority": "low", "assigned_to": 7, "title": "Zoë & Co", "contact_id": 7});
  await hub.tasks.people();
  await hub.tasks.get(7);
  await hub.tasks.update(7, {"description": "Zoë & Co", "due_date": "2027-03-04", "due_time": "Zoë & Co", "priority": "low", "assigned_to": 7, "title": "Zoë & Co", "completed": true});
  await hub.tasks.delete(7);
  await hub.reminders.list({"limit": 7, "cursor": "0", "completed": true});
  for await (const _ of hub.reminders.all({"limit": 7, "completed": true})) { /* read */ }
  await hub.reminders.create({"title": "Zoë & Co", "remind_at": "2027-03-04T15:30:00-06:00", "description": "Zoë & Co", "contact_id": 7, "repeats": "one_time", "email": true});
  await hub.reminders.get(7);
  await hub.reminders.update(7, {"title": "Zoë & Co", "remind_at": "2027-03-04T15:30:00-06:00", "description": "Zoë & Co", "completed": true});
  await hub.reminders.delete(7);
  await hub.pipelines.list();
  await hub.deals.list({"limit": 7, "cursor": "0", "pipeline_id": 7, "contact_id": 7, "archived": true});
  for await (const _ of hub.deals.all({"limit": 7, "pipeline_id": 7, "contact_id": 7, "archived": true})) { /* read */ }
  await hub.deals.create({"description": "Zoë & Co", "deal_type": "Zoë & Co", "contact_id": 7, "pipeline_id": 7, "stage_id": 7, "expected_close_date": "2027-03-04", "property_address": "Zoë & Co", "property_city": "Zoë & Co", "property_state_id": 7, "property_zip": "Zoë & Co", "arv_cents": 7, "asking_price_cents": 7, "repair_estimate_cents": 7, "offer_cash_cents": 7, "buy_price_cents": 7, "resale_price_cents": 7, "closing_costs_cents": 7, "source": "Zoë & Co", "probability": 7, "priority": "low", "earnest_money_due_date": "2027-03-04", "option_end_date": "2027-03-04", "inspection_date": "2027-03-04", "title_commitment_due_date": "2027-03-04", "title_objection_due_date": "2027-03-04", "financing_due_date": "2027-03-04", "assignment_due_date": "2027-03-04", "buyer_earnest_money_due_date": "2027-03-04", "a_to_b_closing_date": "2027-03-04", "b_to_c_closing_date": "2027-03-04", "dates_done": ["earnest_money_due_date"], "title": "Zoë & Co", "value_cents": 7});
  await hub.deals.get(7);
  await hub.deals.update(7, {"description": "Zoë & Co", "deal_type": "Zoë & Co", "contact_id": 7, "pipeline_id": 7, "stage_id": 7, "expected_close_date": "2027-03-04", "property_address": "Zoë & Co", "property_city": "Zoë & Co", "property_state_id": 7, "property_zip": "Zoë & Co", "arv_cents": 7, "asking_price_cents": 7, "repair_estimate_cents": 7, "offer_cash_cents": 7, "buy_price_cents": 7, "resale_price_cents": 7, "closing_costs_cents": 7, "source": "Zoë & Co", "probability": 7, "priority": "low", "earnest_money_due_date": "2027-03-04", "option_end_date": "2027-03-04", "inspection_date": "2027-03-04", "title_commitment_due_date": "2027-03-04", "title_objection_due_date": "2027-03-04", "financing_due_date": "2027-03-04", "assignment_due_date": "2027-03-04", "buyer_earnest_money_due_date": "2027-03-04", "a_to_b_closing_date": "2027-03-04", "b_to_c_closing_date": "2027-03-04", "dates_done": ["earnest_money_due_date"], "title": "Zoë & Co", "value_cents": 7});
  await hub.deals.delete(7);
  await hub.appointments.list({"limit": 7, "cursor": "0", "contact_id": 7, "status": "set", "starts_after": "2027-03-04T15:30:00-06:00"});
  for await (const _ of hub.appointments.all({"limit": 7, "contact_id": 7, "status": "set", "starts_after": "2027-03-04T15:30:00-06:00"})) { /* read */ }
  await hub.appointments.create({"contact_id": 7, "starts_at": "2027-03-04T15:30:00-06:00", "place": "Zoë & Co", "note": "Zoë & Co", "tell_contact": true});
  await hub.appointments.get(7);
  await hub.appointments.move(7, {"starts_at": "2027-03-04T15:30:00-06:00"});
  await hub.appointments.cancel(7);
  await hub.campaigns.list();
  await hub.campaigns.listContacts(7, {"limit": 7, "cursor": "0"});
  for await (const _ of hub.campaigns.listContactsAll(7, {"limit": 7})) { /* read */ }
  await hub.campaigns.addContact(7, {"contact_id": 7});
  await hub.campaigns.stopContact(7, 7);
  await hub.lists.list();
  await hub.lists.listContacts(7, {"limit": 7, "cursor": "0"});
  for await (const _ of hub.lists.listContactsAll(7, {"limit": 7})) { /* read */ }
  await hub.lists.buy(7, {"max_leads": 7});
  await hub.homes.analyzeDeal({"address": "Zoë & Co", "price_cents": 7, "repairs_cents": 7, "arv_cents": 7, "as_is_cents": 7, "rent_cents": 7, "condition": "A", "beds": 7, "baths": 1.5, "sqft": 7, "year_built": 7});
  await hub.homes.getPropertyRecord({"address": "Zoë & Co", "zip": "Zoë & Co"});
  await hub.account.me();
  await hub.account.profile();
  await hub.transactions.list({"status": "open", "limit": 7, "cursor": "0"});
  for await (const _ of hub.transactions.all({"status": "open", "limit": 7})) { /* read */ }
  await hub.events.list();
  await hub.classes.list();
  await hub.reports.kpis({"from_month": "Zoë & Co", "to_month": "Zoë & Co", "source": "Zoë & Co"});
  await hub.reports.marketing({"by": "source", "period": "30_days"});
  await hub.reports.mailCampaigns({"limit": 7, "cursor": "0", "status": "draft"});
  for await (const _ of hub.reports.mailCampaignsAll({"limit": 7, "status": "draft"})) { /* read */ }
  await hub.reports.mailCampaign(7);
  await hub.webhooks.list();
  await hub.webhooks.create({"url": "Zoë & Co", "events": ["Zoë & Co"]});
  await hub.webhooks.delete(7);
  await hub.webhooks.enable(7);
  await hub.webhooks.test(7);
  await hub.webhooks.deliveries(7, {"limit": 7, "cursor": "0"});
  for await (const _ of hub.webhooks.deliveriesAll(7, {"limit": 7})) { /* read */ }
}
