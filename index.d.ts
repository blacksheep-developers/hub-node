// Made by sdks/generate.py from the API description. Change that, not this.
export interface Appointment {
  id: number;
  contact_id: number;
  starts_at: string;
  minutes: number;
  place: string;
  note: string;
  status: 'set' | 'canceled';
  booked_by: 'agent' | 'contact';
  tell_contact: boolean;
  created_at: string;
}
export interface AppointmentCreate {
  contact_id: number;
  /** With an offset: 2027-02-03T09:00:00-06:00 */
  starts_at: string | Date;
  place?: string;
  /** For the agent. The contact never sees it. */
  note?: string;
  /** Text or email the contact as the agent, now and before the visit */
  tell_contact?: boolean;
}
export interface AppointmentMove {
  starts_at: string | Date;
}
export interface AppointmentPage {
  data: Appointment[];
  next_cursor: string | null;
}
export interface BuyLeads {
  /** The most to buy now */
  max_leads: number;
}
export interface Campaign {
  id: number;
  name: string;
  description: string | null;
  /** Only an active campaign sends anything */
  status: string;
  active_contacts: number;
  created_at: string;
}
export interface CampaignAdd {
  contact_id: number;
}
export interface CampaignContact {
  id: number;
  campaign_id: number;
  contact_id: number;
  status: string;
  next_step: number | null;
  next_step_at: string | null;
  started_at: string | null;
}
export interface CampaignContactPage {
  data: CampaignContact[];
  next_cursor: string | null;
}
export interface CampaignList {
  data: Campaign[];
  next_cursor: string | null;
}
export interface CeClass {
  id: number;
  name: string;
  description: string | null;
  trec_number: string | null;
  ce_hours: number;
  instructor: string | null;
  starts_at: string | null;
  ends_at: string | null;
  timezone: string;
  format: string | null;
  /** The public price. StepStone agents attend free. */
  price_cents: number;
  spots_left: number | null;
  place: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  url: string;
}
export interface CeClassList {
  data: CeClass[];
  next_cursor: string | null;
}
export interface Contact {
  id: number;
  first_name: string;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  phone_secondary: string | null;
  company: string | null;
  job_title: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  country: string | null;
  source: string | null;
  marketing_channel: string | null;
  marketing_campaign: string | null;
  type: string;
  notes: string | null;
  tags: string[];
  stage: string | null;
  /** Do not call, text or email this person */
  do_not_contact: boolean;
  /** Do not text this person */
  text_opt_out: boolean;
  /** Send this person no marketing email */
  email_opt_out: boolean;
  /** Fields the Hub has a value for but cannot share, such as a skip traced phone */
  withheld: string[];
  created_at: string;
  updated_at: string;
}
export interface ContactCreate {
  last_name?: string | null;
  email?: string | null;
  phone?: string | null;
  phone_secondary?: string | null;
  company?: string | null;
  job_title?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  country?: string | null;
  /** Where this person came from */
  source?: string | null;
  /** How your marketing reached them, like Direct mail */
  marketing_channel?: string | null;
  /** Which campaign, like October postcards */
  marketing_campaign?: string | null;
  notes?: string | null;
  /** Buyer, Seller, Lead and so on */
  type?: string | null;
  /** Where they are with the agent */
  stage?: 'prospect' | 'new' | 'contacted' | 'appointment' | 'agreement' | 'closed' | 'nurture' | 'dead' | null;
  /** Replaces every tag */
  tags?: string[] | null;
  /** true: nobody calls, texts or emails them. Only the agent can undo it. */
  do_not_contact?: boolean | null;
  /** true: no more texts. Only the agent or the person can undo it. */
  text_opt_out?: boolean | null;
  /** true: no more marketing email. Only the agent or the person can undo it. */
  email_opt_out?: boolean | null;
  first_name: string;
}
export interface ContactMerge {
  /** The contact that goes away. Everything on it moves. */
  duplicate_id: number;
}
export interface ContactPage {
  data: Contact[];
  /** Send as `cursor` for the next page */
  next_cursor: string | null;
}
/** Send only what changes. */
export interface ContactUpdate {
  last_name?: string | null;
  email?: string | null;
  phone?: string | null;
  phone_secondary?: string | null;
  company?: string | null;
  job_title?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  country?: string | null;
  /** Where this person came from */
  source?: string | null;
  /** How your marketing reached them, like Direct mail */
  marketing_channel?: string | null;
  /** Which campaign, like October postcards */
  marketing_campaign?: string | null;
  notes?: string | null;
  /** Buyer, Seller, Lead and so on */
  type?: string | null;
  /** Where they are with the agent */
  stage?: 'prospect' | 'new' | 'contacted' | 'appointment' | 'agreement' | 'closed' | 'nurture' | 'dead' | null;
  /** Replaces every tag */
  tags?: string[] | null;
  /** true: nobody calls, texts or emails them. Only the agent can undo it. */
  do_not_contact?: boolean | null;
  /** true: no more texts. Only the agent or the person can undo it. */
  text_opt_out?: boolean | null;
  /** true: no more marketing email. Only the agent or the person can undo it. */
  email_opt_out?: boolean | null;
  first_name?: string | null;
  /** Adds to their tags */
  add_tags?: string[] | null;
  /** Takes tags off */
  remove_tags?: string[] | null;
}
export interface Deal {
  id: number;
  title: string;
  description: string | null;
  deal_type: string | null;
  status: string | null;
  contact_id: number | null;
  pipeline_id: number | null;
  stage_id: number | null;
  stage_name: string | null;
  outcome: 'open' | 'won' | 'lost';
  value_cents: number;
  expected_close_date: string | null;
  property_address: string | null;
  property_city: string | null;
  property_state_id: number | null;
  property_zip: string | null;
  arv_cents: number | null;
  asking_price_cents: number | null;
  repair_estimate_cents: number | null;
  offer_cash_cents: number | null;
  buy_price_cents: number | null;
  resale_price_cents: number | null;
  closing_costs_cents: number | null;
  source: string | null;
  probability: number | null;
  priority: string | null;
  earnest_money_due_date: string | null;
  option_end_date: string | null;
  inspection_date: string | null;
  title_commitment_due_date: string | null;
  title_objection_due_date: string | null;
  financing_due_date: string | null;
  assignment_due_date: string | null;
  buyer_earnest_money_due_date: string | null;
  a_to_b_closing_date: string | null;
  b_to_c_closing_date: string | null;
  dates_done: ('earnest_money_due_date' | 'option_end_date' | 'inspection_date' | 'title_commitment_due_date' | 'title_objection_due_date' | 'financing_due_date' | 'assignment_due_date' | 'buyer_earnest_money_due_date' | 'a_to_b_closing_date' | 'b_to_c_closing_date')[];
  archived: boolean;
  created_at: string;
  updated_at: string;
}
export interface DealAnalysis {
  address: string;
  condition: 'A' | 'B' | 'C' | 'D' | 'F';
  /** Worth fixed up */
  arv: Estimate | null;
  /** Worth today */
  as_is: Estimate | null;
  /** Rent a month */
  rent: Estimate | null;
  repairs: Repairs;
  best_plan: 'wholesale' | 'flip' | 'rental' | 'wrap' | null;
  plans: PlanResult[];
  /** What to send for a fuller answer */
  missing: string[];
  /** Words to show a person beside the figures */
  notes: string[];
}
export interface DealCreate {
  description?: string | null;
  deal_type?: string | null;
  contact_id?: number | null;
  /** Leave out for the agent's default */
  pipeline_id?: number | null;
  /** Leave out for the first stage */
  stage_id?: number | null;
  expected_close_date?: string | null;
  property_address?: string | null;
  property_city?: string | null;
  /** Texas is 51 */
  property_state_id?: number | null;
  property_zip?: string | null;
  arv_cents?: number | null;
  asking_price_cents?: number | null;
  repair_estimate_cents?: number | null;
  offer_cash_cents?: number | null;
  /** Double closing: what the agent pays the seller */
  buy_price_cents?: number | null;
  /** Double closing: what the end buyer pays the agent */
  resale_price_cents?: number | null;
  /** Double closing: what both closings cost the agent */
  closing_costs_cents?: number | null;
  source?: string | null;
  probability?: number | null;
  priority?: 'low' | 'medium' | 'high' | 'urgent' | null;
  /** Earnest money and option fee */
  earnest_money_due_date?: string | null;
  /** End of the option period */
  option_end_date?: string | null;
  /** Inspection or walkthrough */
  inspection_date?: string | null;
  /** Title commitment */
  title_commitment_due_date?: string | null;
  /** Title objections */
  title_objection_due_date?: string | null;
  /** Financing approval */
  financing_due_date?: string | null;
  /** Assignment signed by */
  assignment_due_date?: string | null;
  /** Your buyer's earnest money */
  buyer_earnest_money_due_date?: string | null;
  /** Double closing: the agent buys from the seller */
  a_to_b_closing_date?: string | null;
  /** Double closing: the agent resells to the end buyer */
  b_to_c_closing_date?: string | null;
  /** The dates already met. Replaces the list */
  dates_done?: ('earnest_money_due_date' | 'option_end_date' | 'inspection_date' | 'title_commitment_due_date' | 'title_objection_due_date' | 'financing_due_date' | 'assignment_due_date' | 'buyer_earnest_money_due_date' | 'a_to_b_closing_date' | 'b_to_c_closing_date')[] | null;
  title: string;
  value_cents?: number;
}
export interface DealPage {
  data: Deal[];
  next_cursor: string | null;
}
/** Only the address is needed. Anything you send is used instead of our own figure. */
export interface DealQuestion {
  /** Street, city and ZIP code: 100 Sample St, Austin, TX 78701 */
  address: string;
  /** What you would pay for it */
  price_cents?: number | null;
  /** Repairs to make it like new, before any cushion. The agent's cushion, 10% unless they changed it, is added. */
  repairs_cents?: number | null;
  /** Worth fixed up */
  arv_cents?: number | null;
  /** Worth today */
  as_is_cents?: number | null;
  /** Rent a month */
  rent_cents?: number | null;
  /** A is like new, C needs cosmetic work, F is a gut job */
  condition?: 'A' | 'B' | 'C' | 'D' | 'F' | null;
  beds?: number | null;
  baths?: number | null;
  sqft?: number | null;
  year_built?: number | null;
}
/** Send only what changes. null empties a field. */
export interface DealUpdate {
  description?: string | null;
  deal_type?: string | null;
  contact_id?: number | null;
  /** Leave out for the agent's default */
  pipeline_id?: number | null;
  /** Leave out for the first stage */
  stage_id?: number | null;
  expected_close_date?: string | null;
  property_address?: string | null;
  property_city?: string | null;
  /** Texas is 51 */
  property_state_id?: number | null;
  property_zip?: string | null;
  arv_cents?: number | null;
  asking_price_cents?: number | null;
  repair_estimate_cents?: number | null;
  offer_cash_cents?: number | null;
  /** Double closing: what the agent pays the seller */
  buy_price_cents?: number | null;
  /** Double closing: what the end buyer pays the agent */
  resale_price_cents?: number | null;
  /** Double closing: what both closings cost the agent */
  closing_costs_cents?: number | null;
  source?: string | null;
  probability?: number | null;
  priority?: 'low' | 'medium' | 'high' | 'urgent' | null;
  /** Earnest money and option fee */
  earnest_money_due_date?: string | null;
  /** End of the option period */
  option_end_date?: string | null;
  /** Inspection or walkthrough */
  inspection_date?: string | null;
  /** Title commitment */
  title_commitment_due_date?: string | null;
  /** Title objections */
  title_objection_due_date?: string | null;
  /** Financing approval */
  financing_due_date?: string | null;
  /** Assignment signed by */
  assignment_due_date?: string | null;
  /** Your buyer's earnest money */
  buyer_earnest_money_due_date?: string | null;
  /** Double closing: the agent buys from the seller */
  a_to_b_closing_date?: string | null;
  /** Double closing: the agent resells to the end buyer */
  b_to_c_closing_date?: string | null;
  /** The dates already met. Replaces the list */
  dates_done?: ('earnest_money_due_date' | 'option_end_date' | 'inspection_date' | 'title_commitment_due_date' | 'title_objection_due_date' | 'financing_due_date' | 'assignment_due_date' | 'buyer_earnest_money_due_date' | 'a_to_b_closing_date' | 'b_to_c_closing_date')[] | null;
  title?: string | null;
  value_cents?: number | null;
}
export interface Delivery {
  id: number;
  event_id: string;
  event: string;
  status: 'pending' | 'delivered' | 'failed';
  attempts: number;
  /** The HTTP status you answered */
  last_response: number | null;
  next_attempt_at: string | null;
  created_at: string;
}
export interface DeliveryPage {
  data: Delivery[];
  next_cursor: string | null;
}
export interface Estimate {
  cents: number;
  low_cents: number | null;
  high_cents: number | null;
  /** sales: homes sold or leased nearby. county: the county's value. hud: HUD's fair rent. investor_rule: what a cash investor would pay. sent: your own. */
  basis: 'sales' | 'county' | 'hud' | 'investor_rule' | 'sent';
  /** How many sales or leases, when basis is sales */
  based_on: number | null;
}
export interface Event {
  id: number;
  title: string;
  kind: string | null;
  description_html: string | null;
  format: string;
  starts_at: string | null;
  ends_at: string | null;
  timezone: string;
  market: string | null;
  place: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  price_cents: number;
  has_ce_credit: boolean;
  url: string;
}
export interface EventList {
  data: Event[];
  next_cursor: string | null;
}
export interface Group {
  id: number;
  name: string;
  description: string | null;
  contact_count: number;
}
export interface GroupAdd {
  contact_ids: number[];
}
export interface GroupCreate {
  name: string;
  description?: string | null;
}
export interface GroupList {
  data: Group[];
  next_cursor: string | null;
}
export interface KpiMonth {
  /** Closed deals the agent bought and resold */
  double_closings: number;
  /** Closings that paid a commission. The amounts are not in the API */
  commission_closings: number;
  /** Closed, and what it made is not known to this app. Never counted as 0 */
  closings_without_amount: number;
  assignment_fees_cents: number;
  /** Resale price less buy price and closing costs. Below 0 is a loss */
  double_closing_profit_cents: number;
  /** Assignment fees plus double-closing profit */
  made_cents: number;
  spent_cents: number;
  qualified_leads: number;
  cost_per_qualified_lead_cents: number | null;
  offers: number;
  contracts: number;
  closed: number;
  average_assignment_fee_cents: number | null;
  average_double_closing_profit_cents: number | null;
  /** Like 2027-03 */
  month: string;
}
export interface KpiNumbers {
  /** Closed deals the agent bought and resold */
  double_closings: number;
  /** Closings that paid a commission. The amounts are not in the API */
  commission_closings: number;
  /** Closed, and what it made is not known to this app. Never counted as 0 */
  closings_without_amount: number;
  assignment_fees_cents: number;
  /** Resale price less buy price and closing costs. Below 0 is a loss */
  double_closing_profit_cents: number;
  /** Assignment fees plus double-closing profit */
  made_cents: number;
  spent_cents: number;
  qualified_leads: number;
  cost_per_qualified_lead_cents: number | null;
  offers: number;
  contracts: number;
  closed: number;
  average_assignment_fee_cents: number | null;
  average_double_closing_profit_cents: number | null;
}
export interface KpiReport {
  from_month: string;
  to_month: string;
  source: string | null;
  /** Oldest first */
  months: KpiMonth[];
  total: KpiNumbers;
  /** What source can be */
  sources: string[];
  /** True when some of the agent's people, deals or spending are not in these numbers: they stay inside the Hub, or the agent kept this app to some pipelines or groups. The Hub's own page can show more */
  left_out: boolean;
}
export interface LeadList {
  id: number;
  name: string;
  kind: string;
  status: string;
  contact_count: number;
  /** What one more lead costs, or null */
  price_cents: number | null;
  can_buy: boolean;
}
export interface LeadListPage {
  data: LeadList[];
  next_cursor: string | null;
}
export interface MailCampaign {
  first_mailed_on: string | null;
  last_mailed_on: string | null;
  sent: number;
  /** Pieces that reached the mailbox */
  delivered: number;
  /** How many of delivered had no scan, so the date is worked out */
  delivered_estimated: number;
  /** Pieces the post office sent back */
  returned: number;
  /** Owners who opened the piece's link, or answered within 90 days of it */
  responses: number;
  appointments: number;
  deals: number;
  cost_cents: number;
  cost_per_response_cents: number | null;
  cost_per_deal_cents: number | null;
  id: number;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'done' | 'archived';
  created_at: string;
  started_at: string | null;
  /** True when some of the agent's people, deals or spending are not in these numbers: they stay inside the Hub, or the agent kept this app to some pipelines or groups. The Hub's own page can show more */
  left_out: boolean;
}
export interface MailCampaignDetail {
  first_mailed_on: string | null;
  last_mailed_on: string | null;
  sent: number;
  /** Pieces that reached the mailbox */
  delivered: number;
  /** How many of delivered had no scan, so the date is worked out */
  delivered_estimated: number;
  /** Pieces the post office sent back */
  returned: number;
  /** Owners who opened the piece's link, or answered within 90 days of it */
  responses: number;
  appointments: number;
  deals: number;
  cost_cents: number;
  cost_per_response_cents: number | null;
  cost_per_deal_cents: number | null;
  id: number;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'done' | 'archived';
  created_at: string;
  started_at: string | null;
  /** True when some of the agent's people, deals or spending are not in these numbers: they stay inside the Hub, or the agent kept this app to some pipelines or groups. The Hub's own page can show more */
  left_out: boolean;
  steps: MailStep[];
}
export interface MailCampaignPage {
  data: MailCampaign[];
  next_cursor: string | null;
}
export interface MailStep {
  first_mailed_on: string | null;
  last_mailed_on: string | null;
  sent: number;
  /** Pieces that reached the mailbox */
  delivered: number;
  /** How many of delivered had no scan, so the date is worked out */
  delivered_estimated: number;
  /** Pieces the post office sent back */
  returned: number;
  /** Owners who opened the piece's link, or answered within 90 days of it */
  responses: number;
  appointments: number;
  deals: number;
  cost_cents: number;
  cost_per_response_cents: number | null;
  cost_per_deal_cents: number | null;
  /** 1 is the first piece */
  step: number;
  /** Days after the piece before it */
  delay_days: number | null;
}
export interface MarketingNumbers {
  /** Closed deals the agent bought and resold */
  double_closings: number;
  /** Closings that paid a commission. The amounts are not in the API */
  commission_closings: number;
  /** Closed, and what it made is not known to this app. Never counted as 0 */
  closings_without_amount: number;
  assignment_fees_cents: number;
  /** Resale price less buy price and closing costs. Below 0 is a loss */
  double_closing_profit_cents: number;
  /** Assignment fees plus double-closing profit */
  made_cents: number;
  people: number;
  leads: number;
  appointments: number;
  contracts: number;
  closed: number;
  spent_cents: number;
  cost_per_lead_cents: number | null;
  cost_per_closing_cents: number | null;
  /** made_cents less spent_cents. Commissions are not in it */
  profit_cents: number;
}
export interface MarketingReport {
  by: 'source' | 'channel' | 'campaign';
  period: '30_days' | '90_days' | '12_months' | 'all_time';
  /** Most profit first */
  data: MarketingRow[];
  total: MarketingNumbers;
  /** True when some of the agent's people, deals or spending are not in these numbers: they stay inside the Hub, or the agent kept this app to some pipelines or groups. The Hub's own page can show more */
  left_out: boolean;
  next_cursor: string | null;
}
export interface MarketingRow {
  /** Closed deals the agent bought and resold */
  double_closings: number;
  /** Closings that paid a commission. The amounts are not in the API */
  commission_closings: number;
  /** Closed, and what it made is not known to this app. Never counted as 0 */
  closings_without_amount: number;
  assignment_fees_cents: number;
  /** Resale price less buy price and closing costs. Below 0 is a loss */
  double_closing_profit_cents: number;
  /** Assignment fees plus double-closing profit */
  made_cents: number;
  people: number;
  leads: number;
  appointments: number;
  contracts: number;
  closed: number;
  spent_cents: number;
  cost_per_lead_cents: number | null;
  cost_per_closing_cents: number | null;
  /** made_cents less spent_cents. Commissions are not in it */
  profit_cents: number;
  /** The source, channel or campaign, or "Not recorded" */
  name: string;
}
export interface Me {
  app: string;
  mode: 'live' | 'test';
  /** null for a test key */
  agent_id: number | null;
  permissions: string[];
  monthly_cap_cents: number;
  spent_this_month_cents: number;
}
export interface Message {
  id: number;
  contact_id: number;
  channel: 'text' | 'email';
  direction: 'sent' | 'received';
  subject: string | null;
  text: string;
  /** Who sent it, when it was sent */
  sent_by: 'agent' | 'app' | 'automatic' | null;
  created_at: string;
}
/** Goes out from the agent's own number or email address, as the agent. */
export interface MessageCreate {
  channel: 'text' | 'email';
  /** What to say. A text can be 1,200 characters at most. */
  text: string;
  /** For an email */
  subject?: string | null;
}
export interface MessagePage {
  data: Message[];
  next_cursor: string | null;
}
export interface NewWebhook {
  id: number;
  url: string;
  events: string[];
  status: 'active' | 'disabled';
  failing_since: string | null;
  created_at: string;
  /** Signs every notice. Shown this once. */
  secret: string;
}
export interface Note {
  id: number;
  contact_id: number;
  text: string;
  pinned: boolean;
  author: string;
  created_at: string;
}
export interface NoteCreate {
  text: string;
  /** Keep it above the other notes */
  pinned?: boolean;
}
export interface NoteList {
  data: Note[];
  next_cursor: string | null;
}
export interface Ping {
  event_id: string;
}
export interface Pipeline {
  id: number;
  name: string;
  is_default: boolean;
  is_shared: boolean;
  /** True for the agent's own deals, such as wholesale, not a client's */
  is_own_deals: boolean;
  stages: Stage[];
}
export interface PipelineList {
  data: Pipeline[];
  next_cursor: string | null;
}
export interface PlanResult {
  plan: 'wholesale' | 'flip' | 'rental' | 'wrap';
  /** Against the agent's own targets */
  grade: 'A' | 'B' | 'C' | 'D' | 'F' | null;
  /** After every cost, over the whole plan: for a rental, the years it is kept */
  profit_cents: number | null;
  /** Cash each month, for a rental or a wrap */
  monthly_cents: number | null;
  cash_needed_cents: number | null;
  /** A year's cash on the cash left in */
  cash_on_cash_pct: number | null;
  /** How long the plan runs */
  months: number | null;
  /** The most to pay and still meet the agent's targets */
  max_price_cents: number | null;
  /** What is missing, when there is no result */
  why_not: string | null;
}
export interface Profile {
  id: number;
  first_name: string;
  last_name: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  license_number: string;
  bio: string;
  photo_url: string | null;
}
export interface PropertyRecord {
  county: string;
  address: string;
  city: string | null;
  zip: string | null;
  owner_name: string | null;
  /** The county hides this owner */
  confidential: boolean;
  mailing_address: string | null;
  mailing_city: string | null;
  mailing_state: string | null;
  mailing_zip: string | null;
  year_built: number | null;
  living_sqft: number | null;
  land_acres: number | null;
  /** The county's value */
  market_value_cents: number | null;
  tax_year: number | null;
  /** When the county's file is from */
  as_of: string | null;
}
export interface Purchase {
  list_id: number;
  requested: number;
  bought: number;
  /** Found, but already in the agent's contacts: free */
  already_yours: number;
  price_cents: number;
  cost_cents: number;
  contact_ids: number[];
  stopped_because: 'no_more_leads' | 'wallet_empty' | null;
}
/** In the body, so an address never sits in a web log. */
export interface RecordQuestion {
  /** The street address, with any unit: 100 Sample St */
  address: string;
  /** Its five digit ZIP code */
  zip: string;
}
export interface Reminder {
  id: number;
  title: string;
  description: string | null;
  remind_at: string;
  repeats: 'one_time' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  completed: boolean;
  contact_id: number | null;
  created_at: string;
}
export interface ReminderCreate {
  title: string;
  /** With an offset: 2027-02-03T09:00:00-06:00 */
  remind_at: string | Date;
  description?: string | null;
  contact_id?: number | null;
  repeats?: 'one_time' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  /** Email the agent too, not only the Hub's bell */
  email?: boolean;
}
export interface ReminderPage {
  data: Reminder[];
  next_cursor: string | null;
}
/** Send only what changes. */
export interface ReminderUpdate {
  title?: string | null;
  remind_at?: string | Date | null;
  description?: string | null;
  completed?: boolean | null;
}
export interface Repairs {
  /** To make it like new */
  full_cents: number | null;
  /** To make it ready to rent */
  rent_ready_cents: number | null;
  basis: 'estimate' | 'sent';
}
export interface Stage {
  id: number;
  name: string;
  is_won: boolean;
  is_lost: boolean;
}
export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  due_date: string | null;
  due_time: string | null;
  contact_id: number | null;
  /** Who it is for */
  assigned_to: number | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}
export interface TaskCreate {
  description?: string | null;
  due_date?: string | null;
  /** 24 hour, Central: 14:30 */
  due_time?: string | null;
  priority?: 'low' | 'medium' | 'high' | 'urgent' | null;
  /** Someone on the agent's team, from `listTaskPeople` */
  assigned_to?: number | null;
  title: string;
  contact_id?: number | null;
}
export interface TaskPage {
  data: Task[];
  next_cursor: string | null;
}
export interface TaskPeople {
  data: TaskPerson[];
  next_cursor: string | null;
}
export interface TaskPerson {
  id: number;
  name: string;
  /** The agent this app works for */
  is_agent: boolean;
}
/** Send only what changes. */
export interface TaskUpdate {
  description?: string | null;
  due_date?: string | null;
  /** 24 hour, Central: 14:30 */
  due_time?: string | null;
  priority?: 'low' | 'medium' | 'high' | 'urgent' | null;
  /** Someone on the agent's team, from `listTaskPeople` */
  assigned_to?: number | null;
  title?: string | null;
  /** true finishes it, false reopens it */
  completed?: boolean | null;
}
export interface Transaction {
  id: number;
  address: string | null;
  kind: 'sale' | 'lease' | 'referral' | 'retainer' | 'other';
  status: 'open' | 'closed';
  closed_on: string | null;
  /** Another agent's file that this agent is also on */
  shared: boolean;
}
export interface TransactionPage {
  data: Transaction[];
  next_cursor: string | null;
}
export interface Webhook {
  id: number;
  url: string;
  events: string[];
  status: 'active' | 'disabled';
  failing_since: string | null;
  created_at: string;
}
export interface WebhookCreate {
  /** An https:// address of yours */
  url: string;
  /** Any of: contact.created, contact.updated, contact.deleted, contact.stage_changed, contact.do_not_contact, text.received, text.sent, email.received, email.sent, note.created, task.created, task.updated, task.completed, task.deleted, deal.created, deal.updated, deal.deleted, appointment.created, appointment.updated, campaign.joined, campaign.completed, campaign.stopped */
  events: string[];
}
export interface WebhookList {
  data: Webhook[];
  next_cursor: string | null;
}

export interface CallOptions {
  /** Do this once even if you send it twice. One is made for you if you leave it out. */
  idempotencyKey?: string;
}

export interface Account {
  /** Check a key: its app, its permissions and its spending. */
  me(): Promise<Me>;
  /** Get the agent's profile. Needs `profile:read`. */
  profile(): Promise<Profile>;
}

export interface Contacts {
  /** List contacts. Needs `contacts:read`. */
  list(query?: { limit?: number; cursor?: string | null; email?: string | null; phone?: string | null; q?: string | null; updated_since?: string | Date | null; group_id?: number | null }): Promise<ContactPage>;
  /** Every row, page after page: for await (const row of ...) */
  all(query?: { limit?: number; email?: string | null; phone?: string | null; q?: string | null; updated_since?: string | Date | null; group_id?: number | null }): AsyncGenerator<Contact, void, undefined>;
  /** Add a contact. Needs `contacts:write`. */
  create(body: ContactCreate, options?: CallOptions): Promise<Contact>;
  /** Get a contact. Needs `contacts:read`. */
  get(contactId: number): Promise<Contact>;
  /** Change a contact. Needs `contacts:write`. */
  update(contactId: number, body: ContactUpdate): Promise<Contact>;
  /** Remove a contact. Needs `contacts:write`. */
  delete(contactId: number): Promise<void>;
  /** Merge a duplicate into a contact. Needs `contacts:write`. */
  merge(contactId: number, body: ContactMerge): Promise<Contact>;
}

export interface Groups {
  /** List groups. Needs `contacts:read`. */
  list(): Promise<GroupList>;
  /** Add a group. Needs `contacts:write`. */
  create(body: GroupCreate, options?: CallOptions): Promise<Group>;
  /** Get a group. Needs `contacts:read`. */
  get(groupId: number): Promise<Group>;
  /** Remove a group. Its contacts stay. Needs `contacts:write`. */
  delete(groupId: number): Promise<void>;
  /** Put contacts in a group. Needs `contacts:write`. */
  addContacts(groupId: number, body: GroupAdd, options?: CallOptions): Promise<Group>;
  /** Take a contact out of a group. Needs `contacts:write`. */
  removeContact(groupId: number, contactId: number): Promise<void>;
}

export interface Messages {
  /** List texts and emails with a contact. Needs `messages:read`. */
  list(contactId: number, query?: { limit?: number; cursor?: string | null }): Promise<MessagePage>;
  /** Every row, page after page: for await (const row of ...) */
  all(contactId: number, query?: { limit?: number }): AsyncGenerator<Message, void, undefined>;
  /** Send one text or email. Needs `messages:send`. */
  send(contactId: number, body: MessageCreate, options?: CallOptions): Promise<Message>;
}

export interface Notes {
  /** List a contact's notes. Needs `notes:read`. */
  list(contactId: number): Promise<NoteList>;
  /** Add a note to a contact. Needs `notes:write`. */
  create(contactId: number, body: NoteCreate, options?: CallOptions): Promise<Note>;
}

export interface Tasks {
  /** List tasks. Needs `tasks:read`. */
  list(query?: { limit?: number; cursor?: string | null; status?: 'pending' | 'in_progress' | 'completed' | null; contact_id?: number | null; due_before?: string | null }): Promise<TaskPage>;
  /** Every row, page after page: for await (const row of ...) */
  all(query?: { limit?: number; status?: 'pending' | 'in_progress' | 'completed' | null; contact_id?: number | null; due_before?: string | null }): AsyncGenerator<Task, void, undefined>;
  /** Add a task. Needs `tasks:write`. */
  create(body: TaskCreate, options?: CallOptions): Promise<Task>;
  /** List who a task can be given to. Needs `tasks:read`. */
  people(): Promise<TaskPeople>;
  /** Get a task. Needs `tasks:read`. */
  get(taskId: number): Promise<Task>;
  /** Change, finish or reopen a task. Needs `tasks:write`. */
  update(taskId: number, body: TaskUpdate): Promise<Task>;
  /** Remove a task. Needs `tasks:write`. */
  delete(taskId: number): Promise<void>;
}

export interface Reminders {
  /** List reminders. Needs `reminders:read`. */
  list(query?: { limit?: number; cursor?: string | null; completed?: boolean | null }): Promise<ReminderPage>;
  /** Every row, page after page: for await (const row of ...) */
  all(query?: { limit?: number; completed?: boolean | null }): AsyncGenerator<Reminder, void, undefined>;
  /** Add a reminder. Needs `reminders:write`. */
  create(body: ReminderCreate, options?: CallOptions): Promise<Reminder>;
  /** Get a reminder. Needs `reminders:read`. */
  get(reminderId: number): Promise<Reminder>;
  /** Change, finish or reopen a reminder. Needs `reminders:write`. */
  update(reminderId: number, body: ReminderUpdate): Promise<Reminder>;
  /** Remove a reminder. Needs `reminders:write`. */
  delete(reminderId: number): Promise<void>;
}

export interface Pipelines {
  /** List pipelines and their stages. Needs `deals:read`. */
  list(): Promise<PipelineList>;
}

export interface Deals {
  /** List deals. Needs `deals:read`. */
  list(query?: { limit?: number; cursor?: string | null; pipeline_id?: number | null; contact_id?: number | null; archived?: boolean }): Promise<DealPage>;
  /** Every row, page after page: for await (const row of ...) */
  all(query?: { limit?: number; pipeline_id?: number | null; contact_id?: number | null; archived?: boolean }): AsyncGenerator<Deal, void, undefined>;
  /** Add a deal. Needs `deals:write`. */
  create(body: DealCreate, options?: CallOptions): Promise<Deal>;
  /** Get a deal. Needs `deals:read`. */
  get(dealId: number): Promise<Deal>;
  /** Change or move a deal. Needs `deals:write`. */
  update(dealId: number, body: DealUpdate): Promise<Deal>;
  /** Remove a deal. Needs `deals:write`. */
  delete(dealId: number): Promise<void>;
}

export interface Appointments {
  /** List appointments. Needs `appointments:read`. */
  list(query?: { limit?: number; cursor?: string | null; contact_id?: number | null; status?: 'set' | 'canceled' | null; starts_after?: string | Date | null }): Promise<AppointmentPage>;
  /** Every row, page after page: for await (const row of ...) */
  all(query?: { limit?: number; contact_id?: number | null; status?: 'set' | 'canceled' | null; starts_after?: string | Date | null }): AsyncGenerator<Appointment, void, undefined>;
  /** Book an appointment. Needs `appointments:write`. */
  create(body: AppointmentCreate, options?: CallOptions): Promise<Appointment>;
  /** Get an appointment. Needs `appointments:read`. */
  get(appointmentId: number): Promise<Appointment>;
  /** Move an appointment to another time. Needs `appointments:write`. */
  move(appointmentId: number, body: AppointmentMove): Promise<Appointment>;
  /** Cancel an appointment. Needs `appointments:write`. */
  cancel(appointmentId: number, options?: CallOptions): Promise<Appointment>;
}

export interface Campaigns {
  /** List campaigns. Needs `campaigns:read`. */
  list(): Promise<CampaignList>;
  /** List who is in a campaign. Needs `campaigns:read`. */
  listContacts(campaignId: number, query?: { limit?: number; cursor?: string | null }): Promise<CampaignContactPage>;
  /** Every row, page after page: for await (const row of ...) */
  listContactsAll(campaignId: number, query?: { limit?: number }): AsyncGenerator<CampaignContact, void, undefined>;
  /** Put a contact in a campaign. Needs `campaigns:write`. */
  addContact(campaignId: number, body: CampaignAdd, options?: CallOptions): Promise<CampaignContact>;
  /** Stop a campaign for a contact. Needs `campaigns:write`. */
  stopContact(campaignId: number, contactId: number): Promise<void>;
}

export interface Lists {
  /** List lead lists. Needs `lists:read`. */
  list(): Promise<LeadListPage>;
  /** List who is on a lead list. Needs `lists:read`. */
  listContacts(listId: number, query?: { limit?: number; cursor?: string | null }): Promise<ContactPage>;
  /** Every row, page after page: for await (const row of ...) */
  listContactsAll(listId: number, query?: { limit?: number }): AsyncGenerator<Contact, void, undefined>;
  /** Buy more leads for a list, from the agent's wallet. Needs `leads:buy`. */
  buy(listId: number, body: BuyLeads, options?: CallOptions): Promise<Purchase>;
}

export interface Homes {
  /** Analyze a deal. Needs `analysis:read`. */
  analyzeDeal(body: DealQuestion): Promise<DealAnalysis>;
  /** Look up a county property record. Needs `property:read`. */
  getPropertyRecord(body: RecordQuestion): Promise<PropertyRecord>;
}

export interface Reports {
  /** Read the KPI dashboard, month by month. Needs `reports:read`. */
  kpis(query?: { from_month?: string | null; to_month?: string | null; source?: string | null }): Promise<KpiReport>;
  /** Read cost, leads, deals and profit by source, channel or campaign. Needs `reports:read`. */
  marketing(query?: { by?: 'source' | 'channel' | 'campaign'; period?: '30_days' | '90_days' | '12_months' | 'all_time' }): Promise<MarketingReport>;
  /** List mail campaigns and their results. Needs `reports:read`. */
  mailCampaigns(query?: { limit?: number; cursor?: string | null; status?: 'draft' | 'active' | 'paused' | 'done' | 'archived' | null }): Promise<MailCampaignPage>;
  /** Every row, page after page: for await (const row of ...) */
  mailCampaignsAll(query?: { limit?: number; status?: 'draft' | 'active' | 'paused' | 'done' | 'archived' | null }): AsyncGenerator<MailCampaign, void, undefined>;
  /** Get one mail campaign, piece by piece. Needs `reports:read`. */
  mailCampaign(campaignId: number): Promise<MailCampaignDetail>;
}

export interface Transactions {
  /** List the agent's own transactions. Needs `transactions:read`. */
  list(query?: { status?: 'open' | 'closed'; limit?: number; cursor?: string | null }): Promise<TransactionPage>;
  /** Every row, page after page: for await (const row of ...) */
  all(query?: { status?: 'open' | 'closed'; limit?: number }): AsyncGenerator<Transaction, void, undefined>;
}

export interface Events {
  /** List upcoming Hub events. Needs `events:read`. */
  list(): Promise<EventList>;
}

export interface Classes {
  /** List upcoming CE classes. Needs `classes:read`. */
  list(): Promise<CeClassList>;
}

export interface Webhooks {
  /** List webhooks. Needs `webhooks:manage`. */
  list(): Promise<WebhookList>;
  /** Add a webhook. Needs `webhooks:manage`. */
  create(body: WebhookCreate): Promise<NewWebhook>;
  /** Remove a webhook. Needs `webhooks:manage`. */
  delete(webhookId: number): Promise<void>;
  /** Turn a webhook back on. Needs `webhooks:manage`. */
  enable(webhookId: number): Promise<Webhook>;
  /** Send a test notice. Needs `webhooks:manage`. */
  test(webhookId: number, options?: CallOptions): Promise<Ping>;
  /** See what was sent and what you answered. Needs `webhooks:manage`. */
  deliveries(webhookId: number, query?: { limit?: number; cursor?: string | null }): Promise<DeliveryPage>;
  /** Every row, page after page: for await (const row of ...) */
  deliveriesAll(webhookId: number, query?: { limit?: number }): AsyncGenerator<Delivery, void, undefined>;
}

export interface HubOptions {
  apiKey: string;
  baseUrl?: string;
  /** Milliseconds to wait for each answer. 30000 unless you say. */
  timeout?: number;
  /** Extra tries when that is safe. 2 unless you say. */
  maxRetries?: number;
  fetch?: typeof fetch;
}

export class BlackSheepHub {
  constructor(options: string | HubOptions);
  readonly account: Account;
  readonly contacts: Contacts;
  readonly groups: Groups;
  readonly messages: Messages;
  readonly notes: Notes;
  readonly tasks: Tasks;
  readonly reminders: Reminders;
  readonly pipelines: Pipelines;
  readonly deals: Deals;
  readonly appointments: Appointments;
  readonly campaigns: Campaigns;
  readonly lists: Lists;
  readonly homes: Homes;
  readonly reports: Reports;
  readonly transactions: Transactions;
  readonly events: Events;
  readonly classes: Classes;
  readonly webhooks: Webhooks;
}

export type ErrorCode = 'agent_not_active' | 'app_not_live' | 'conflict' | 'idempotency_conflict' | 'insufficient_funds' | 'invalid_request' | 'not_found' | 'permission_denied' | 'rate_limited' | 'server_error' | 'spending_cap_reached' | 'unauthenticated' | 'unavailable' | 'validation_failed' | 'wallet_not_ready' | 'connection' | 'bad_signature';

export class HubError extends Error {
  /** The HTTP status, or 0 when the Hub could not be reached. */
  readonly status: number;
  readonly code: ErrorCode;
  /** The value that was refused, if one was. */
  readonly field: string | null;
  /** Send this to us with a question. */
  readonly requestId: string | null;
}

export interface WebhookEvent {
  id: string;
  type: string;
  occurred_at: string;
  data: { id?: number };
}

export function verifyWebhook(payload: string | Uint8Array, signature: string, secret: string,
  options?: { tolerance?: number; now?: number }): WebhookEvent;

export const VERSION: string;
