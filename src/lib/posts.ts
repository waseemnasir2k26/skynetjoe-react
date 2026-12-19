export type PostCategory =
  | "automation"
  | "aeo"
  | "case-study"
  | "playbook"
  | "operations"
  | "pricing"
  | "tools"
  | "stack"
  | "field-notes";

export type Post = {
  slug: string;
  title: string;
  /** Optional SERP-tuned title (≤55 chars) for <title>/metadata only. */
  seoTitle?: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  category: PostCategory;
  tags: string[];
  coverImage?: string;
  author?: string;
  /**
   * How the body is rendered.
   *  - "html" (default): /blog/[slug] reads content/blog/posts/<slug>.html
   *  - "page": the post ships its own src/app/(skynet)/blog/<slug>/page.tsx
   *    (letter-design essays promoted from /news on 2026-09-21). The dynamic
   *    route skips these in generateStaticParams.
   */
  layout?: "html" | "page";
  /** Letter-design fields (only on layout: "page" posts). */
  eyebrow?: string;
  deck?: string;
  heroImage?: string;
  heroCaption?: string;
  cta?: { label: string; href: string; tagline: string; serviceLabel: string };
};

const CATEGORY_LABEL: Record<PostCategory, string> = {
  automation: "Automation",
  aeo: "AEO",
  "case-study": "Case study",
  playbook: "Playbook",
  operations: "Operations",
  pricing: "Pricing",
  tools: "Tools",
  stack: "Stack",
  "field-notes": "Field notes",
};

export function categoryLabel(c: PostCategory): string {
  return CATEGORY_LABEL[c] ?? c;
}

export const POSTS: Post[] = [
  {
    slug: "slow-follow-up-ai-employees-small-business",
    title: "Slow Follow-Up Is Silent Theft: 3 AI Employees for a Small Business",
    seoTitle: "Slow Follow-Up Fix: 3 AI Employees",
    description: "Late replies hand jobs to your competitor. See the three AI employees we build for small businesses: instant replies, follow-ups and an ops automator.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 5,
    category: "automation",
    tags: ["slow lead follow-up", "ai employees for small business", "lead response automation", "n8n automation agency", "small business automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "abandoned-cart-recovery-automation",
    title: "Abandoned Cart Recovery Automation: Win Back Distracted Buyers",
    seoTitle: "Abandoned Cart Recovery Automation",
    description: "A simple n8n workflow waits an hour, emails a reminder, then texts a nudge if the cart is still open. See how it works and what it can and cannot do.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["abandoned cart recovery", "ecommerce automation", "n8n cart reminder", "cart abandonment email", "online store automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "contract-renewal-reminder-automation",
    title: "Contract Renewal Reminder Automation: Never Miss a Renewal Date",
    seoTitle: "Contract Renewal Reminder Automation",
    description: "An n8n workflow reads your contracts, tracks renewal and expiry dates, and alerts you 90 days ahead so no auto-renewal or price hike slips past you.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["contract renewal reminder", "contract management automation", "n8n document automation", "small business contracts", "renewal date tracking"],
    author: "Waseem Nasir",
  },
  {
    slug: "invoice-reminder-automation-overdue-payments",
    title: "Invoice Reminder Automation: Chase Overdue Payments Politely",
    seoTitle: "Invoice Reminder Automation for Late Pay",
    description: "Skip the awkward call. An n8n workflow sends a friendly nudge at 7 days, a firmer one at 14 and a final notice at 30 days overdue. Polite, automatic.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["invoice reminder automation", "overdue invoice follow-up", "late payment automation", "n8n invoice chaser", "accounts receivable small business"],
    author: "Waseem Nasir",
  },
  {
    slug: "sales-call-to-crm-automation-ai-notes",
    title: "Sales Call to CRM Automation: AI Notes Filed Before You Hang Up",
    seoTitle: "Sales Call to CRM Automation (AI Notes)",
    description: "Stop typing up calls. An n8n workflow has AI pull decisions, action items and next steps from each sales call and files them in your CRM automatically.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["sales call to crm", "ai meeting notes crm", "crm automation", "n8n sales automation", "call summary automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "missed-call-text-back-automation",
    title: "Missed Call Text Back Automation for Small Businesses",
    seoTitle: "Missed Call Text Back Automation",
    description: "Every missed call is a lost lead. This n8n workflow texts the caller within seconds and sends a booking link into your calendar. See how it is set up.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["missed call text back", "small business lead capture", "n8n sms automation", "appointment booking automation", "never miss a lead"],
    author: "Waseem Nasir",
  },
  {
    slug: "no-show-reduction-automation-clinics",
    title: "No-Show Reduction Automation for Clinics and Salons",
    seoTitle: "No-Show Reduction Automation: Clinics",
    description: "Cut empty appointment slots with an n8n workflow: timed confirmations, firmer follow-up for repeat no-shows and an instant wait-list offer on cancellation.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["no-show reduction", "appointment reminder automation", "clinic automation", "wait list automation", "n8n booking workflow"],
    author: "Waseem Nasir",
  },
  {
    slug: "receipt-scanner-expense-report-automation",
    title: "Receipt Scanner Automation: AI Expense Reports in Seconds",
    seoTitle: "Receipt Scanner Automation (AI Expenses)",
    description: "Snap a photo of a receipt and let AI read the amount, vendor and category, then file it in your books. See the n8n workflow that replaces manual expense entry.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["receipt scanner automation", "ai expense reports", "expense tracking automation", "n8n ocr workflow", "bookkeeping automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "google-review-reply-automation-ai",
    title: "Google Review Reply Automation With AI for Small Business",
    seoTitle: "Google Review Reply Automation With AI",
    description: "Answer every Google review in your own tone. An n8n workflow reads each new review, drafts a reply for happy or angry customers and posts it within a minute.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["google review reply automation", "ai review responder", "reputation management small business", "n8n google reviews", "local seo automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "ai-receptionist-for-dentists",
    title: "AI Receptionist for Dentists: Answers Calls and Books Visits",
    seoTitle: "AI Receptionist for Dentists",
    description: "A missed dental call becomes another practice's patient. See how an n8n AI receptionist answers calls, books your calendar and flags emergencies.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["ai receptionist dentist", "dental practice automation", "after hours call answering", "appointment booking automation", "n8n voice workflow"],
    author: "Waseem Nasir",
  },
  {
    slug: "barbershop-no-show-automation-text-confirm",
    title: "Barbershop No-Show Automation: Day-Before Text Confirmations",
    seoTitle: "Barbershop No-Show Automation",
    description: "An empty chair still costs rent. See the n8n workflow that texts clients the day before for one-tap confirm or reschedule and fills gaps from a wait list.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["barbershop no-show automation", "barber appointment reminders", "text confirmation automation", "wait list automation", "salon automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "roofing-quote-follow-up-automation-n8n",
    title: "Roofing Quote Follow-Up Automation: Day 2, Day 5, Day 10 With n8n",
    seoTitle: "Roofing Quote Follow-Up Automation With n8n",
    description: "Roofing quotes go cold when nobody follows up. See how an n8n workflow sends the quote, chases on day 2, 5 and 10, and pings you the moment they reply.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["roofing quote follow up", "n8n follow up automation", "roofer automation", "quote follow-up text", "small business automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "realtor-instant-lead-reply-text-automation",
    title: "Realtor Instant Lead Reply: Text Every New Inquiry the Second It Lands",
    seoTitle: "Realtor Instant Lead Reply Text Automation",
    description: "The first agent to respond often wins the listing. See how an n8n workflow texts every new realtor inquiry within seconds, so you are already booked in.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["realtor lead response", "speed to lead real estate", "n8n real estate automation", "instant text reply", "real estate lead follow-up"],
    author: "Waseem Nasir",
  },
  {
    slug: "freelancer-invoice-reminder-automation-n8n",
    title: "Freelancer Invoice Reminders: Stop Chasing Payments by Hand With n8n",
    seoTitle: "Freelancer Invoice Reminder Automation n8n",
    description: "Chasing invoices is the worst part of freelancing. See how an n8n workflow sends a friendly nudge, a firmer reminder and a final notice without awkward emails.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["invoice reminder automation", "n8n invoice chaser", "freelancer late payment", "accounts receivable automation", "payment reminder email"],
    author: "Waseem Nasir",
  },
  {
    slug: "boutique-abandoned-cart-text-recovery-n8n",
    title: "Abandoned Cart Recovery for Boutiques: A Text an Hour Later With n8n",
    seoTitle: "Boutique Abandoned Cart Text Recovery n8n",
    description: "An abandoned cart is a sale one click from paying. See how an n8n workflow texts the shopper an hour later and offers an example 10% off to bring them back.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["abandoned cart recovery", "boutique ecommerce automation", "n8n cart recovery text", "online store automation", "sms cart reminder"],
    author: "Waseem Nasir",
  },
  {
    slug: "cafe-review-request-text-automation-n8n",
    title: "Cafe Review Requests: Text Every Customer After Their Visit With n8n",
    seoTitle: "Cafe Review Request Text Automation n8n",
    description: "Happy customers forget to review and unhappy ones never do. See how an n8n workflow texts cafe customers after a visit with a review link and private feedback.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["cafe review requests", "google review automation", "n8n review request", "restaurant reputation", "customer feedback automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "restaurant-shift-cover-text-automation-n8n",
    title: "Restaurant Shift Cover Automation: Fill a Sick Call Without the Group Chat",
    seoTitle: "Restaurant Shift Cover Text Automation n8n",
    description: "Someone calls in sick 20 minutes before service. See how n8n texts your backup list in order, gives the shift to the first reply and updates the rota.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "operations",
    tags: ["restaurant shift cover", "staff scheduling automation", "n8n rota automation", "hospitality automation", "sick call replacement"],
    author: "Waseem Nasir",
  },
  {
    slug: "cafe-supplier-price-watch-alert-n8n",
    title: "Cafe Supplier Price Watch: Catch Coffee Price Jumps Before the Invoice",
    seoTitle: "Cafe Supplier Price Watch Alert With n8n",
    description: "Coffee prices jump and you only find out on the invoice. See how an n8n workflow checks supplier prices weekly and alerts you with options when one spikes.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["supplier price monitoring", "cafe cost control", "n8n price alert", "coffee price tracking", "hospitality automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "medspa-client-rebooking-reminder-automation",
    title: "Med Spa Rebooking Reminders: Fill Your Book With Regulars Using n8n",
    seoTitle: "Med Spa Rebooking Reminder Automation",
    description: "Your best clients forget to re-book, then go elsewhere. See how an n8n workflow knows when each treatment is due and sends a friendly rebooking text.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["med spa rebooking", "client retention automation", "n8n appointment reminder", "spa marketing automation", "treatment reminder text"],
    author: "Waseem Nasir",
  },
  {
    slug: "small-business-email-triage-ai-draft-replies",
    title: "Email Triage for Small Business: AI That Sorts and Drafts Replies",
    seoTitle: "Small Business Email Triage With AI Drafts",
    description: "Three hours a day in your inbox is a hidden cost. See how an AI automation reads, sorts and drafts replies in your voice, flagging only what needs you.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["email triage automation", "ai email drafts", "small business inbox", "n8n email workflow", "save time on email"],
    author: "Waseem Nasir",
  },
  {
    slug: "after-hours-lead-response-ai-agent-small-business",
    title: "After-Hours Lead Response: An AI Agent That Answers While You Sleep",
    seoTitle: "After-Hours Lead Response AI Agent",
    description: "A customer asks a pricing question at 11 p.m. and nobody answers. See how an AI agent replies instantly, books calls and follows up automatically, 24/7.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["after hours lead response", "ai agent for small business", "24/7 lead follow-up", "speed to lead", "never miss a lead"],
    author: "Waseem Nasir",
  },
  {
    slug: "automate-data-entry-from-email",
    title: "How to Stop Copying Numbers From Emails Into Spreadsheets",
    seoTitle: "Automate Data Entry From Email (No Retyping)",
    description: "Spending hours copying order totals and customer details from emails into spreadsheets? Here is how an AI workflow does it for you, with honest limits.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 5,
    category: "automation",
    tags: ["data entry automation", "email to spreadsheet", "automate copy paste", "small business automation", "AI workflow", "reduce manual work"],
    author: "Waseem Nasir",
  },
  {
    slug: "ai-customer-support-agent-small-business",
    title: "An AI Support Agent for Small Business: Answer Repeat Questions Instantly",
    seoTitle: "AI Customer Support Agent for Small Business",
    description: "Answering the same ten customer questions fifty times a day? Learn how an AI support agent trained on your own docs works, and where humans stay in charge.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["AI customer support", "support automation", "AI chatbot for business", "customer service automation", "small business automation", "AI agent"],
    author: "Waseem Nasir",
  },
  {
    slug: "automate-weekly-reports",
    title: "How to Automate Your Weekly Report So It Writes Itself",
    seoTitle: "Automate Weekly Reports With AI (Step by Step)",
    description: "Stop spending Sunday night pulling numbers from five tools into slides. See how an AI automation builds and emails your weekly report, and its limits.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "operations",
    tags: ["automate weekly reports", "AI reporting", "business reporting automation", "data to report", "small business automation", "save time"],
    author: "Waseem Nasir",
  },
  {
    slug: "automate-sales-follow-up",
    title: "Sales Follow-Up Automation: Stop Good Deals Going Cold",
    seoTitle: "Automate Sales Follow-Up So Deals Stop Dying",
    description: "You send the proposal, then life gets busy and the deal goes quiet. See how AI follow-up automation keeps prospects warm without feeling pushy or robotic.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["sales follow-up automation", "automated follow up emails", "AI sales assistant", "proposal follow up", "lead nurturing", "small business automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "automate-meeting-scheduling",
    title: "How to Automate Meeting Scheduling and End the Email Ping-Pong",
    seoTitle: "Automate Meeting Scheduling With AI",
    description: "Eight emails to book one 30-minute call? See how an AI scheduler checks your calendar, offers real times, books, reminds and reschedules for you.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["meeting scheduling automation", "AI scheduler", "calendar automation", "booking automation", "save time", "small business automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "ai-social-media-content-automation",
    title: "How AI Can Keep Your Social Media Active When You Have No Time",
    seoTitle: "AI Social Media Content Automation for Owners",
    description: "Posting daily takes hours you do not have. See how an AI content engine turns one rough idea into a week of posts in your voice, with you approving each one.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "automation",
    tags: ["social media automation", "AI content creation", "content engine", "consistent posting", "small business marketing", "AI writing"],
    author: "Waseem Nasir",
  },
  {
    slug: "get-paid-faster-automated-payment-reminders",
    title: "Get Paid Faster: Automating Polite Payment Reminders",
    seoTitle: "Automate Invoice Payment Reminders (Polite)",
    description: "You did the work, sent the invoice, and heard nothing. See how automated reminders chase politely on schedule so you get paid sooner without awkwardness.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "operations",
    tags: ["invoice reminders", "late payment automation", "accounts receivable", "cash flow", "payment follow up", "small business automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "scale-your-team-without-hiring-ai-automation",
    title: "Scale Output Without Scaling Payroll: What to Automate Before You Hire",
    seoTitle: "Scale Without Hiring: Automate Before You Hire",
    description: "Before you hire for data entry, scheduling or follow-ups, see which repetitive tasks AI automation can take over so your people focus on creative, human work.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "playbook",
    tags: ["scale without hiring", "AI workforce", "automation vs hiring", "small business growth", "repetitive tasks", "operations"],
    author: "Waseem Nasir",
  },
  {
    slug: "how-ai-automation-works-trigger-brain-action",
    title: "How AI Automation Actually Works: Trigger, Brain, Action",
    seoTitle: "How AI Automation Works: Trigger, Brain, Action",
    description: "AI automation explained without hype: every working automation has three parts, a trigger, an AI model and an action. Learn what each does and where to start.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "playbook",
    tags: ["how AI automation works", "AI automation explained", "trigger and action", "small business automation", "AI for beginners", "workflow automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "four-places-small-business-loses-time-automation",
    title: "Four Places Your Week Leaks, and the Automation That Fixes Each",
    seoTitle: "4 Places Your Week Leaks (and How to Fix It)",
    description: "Inbox, follow-up, data entry and scheduling quietly eat a small business week. See what each leak looks like and the automation that closes it.",
    publishedAt: "2026-10-13",
    updatedAt: "2026-10-13",
    readingTime: 4,
    category: "playbook",
    tags: ["save time small business", "inbox automation", "follow-up automation", "data entry automation", "scheduling automation", "AI automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "free-n8n-workflows-small-business-2026",
    title:
      "10 Free n8n Workflows for Small Business (Latest 2026): Import in 4 Steps",
    seoTitle: "10 Free n8n Workflows for Small Business 2026",
    description:
      "10 free n8n workflows for small business, built for freight, plumbers, Shopify, gyms and more. Each imports in 4 steps and send nodes ship disabled.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-12",
    readingTime: 6,
    category: "automation",
    tags: [
      "free n8n workflows",
      "small business automation",
      "n8n templates",
      "n8n workflow json",
      "whatsapp automation",
      "shopify automation",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "muse-ai-account-vps-free-vpn-1-billion-tokens",
    title:
      "Muse AI Account Not Working? VPS + Free VPN Fix for 1 Billion Free Tokens",
    seoTitle: "Muse AI Signup Fix: VPS + Free VPN",
    description:
      "Muse AI signup failing outside the US? Use a VPS, a free USA VPN and your email, then redeem an invite code for 1 billion free tokens. Steps and FAQ.",
    publishedAt: "2026-10-05",
    updatedAt: "2026-10-05",
    readingTime: 4,
    category: "tools",
    tags: ["muse ai", "meta muse", "muse ai free tokens", "vpn", "vps", "ai tools"],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-freight-quote-email-parser",
    title: "The n8n Freight Quote Email Parser: One Email In, Eight Fields Out",
    seoTitle: "n8n Freight Quote Email Parser with Claude",
    description:
      "An n8n workflow read 20 freight quote emails on 2026-09-18, filling 6.75 of 8 fields each with Claude Haiku 4.5 and writing one Postgres row per email.",
    publishedAt: "2026-09-21",
    updatedAt: "2026-09-21",
    readingTime: 12,
    category: "automation",
    tags: [
      "n8n email parser",
      "free n8n template",
      "n8n workflow json",
      "claude api",
      "anthropic claude haiku 4.5",
      "freight quote automation",
      "logistics automation",
      "postgres automation",
      "ai email extraction",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-shorts-factory-workflow",
    title:
      "The n8n Shorts Factory Workflow: One Topic In, a Captioned 9:16 Short Out",
    seoTitle: "n8n Shorts Factory: Topic In, Short Out",
    description:
      "The n8n Shorts Factory workflow turns one topic string into a captioned 9:16 MP4: 28 nodes wiring Groq, ElevenLabs and a self-hosted ffmpeg service.",
    publishedAt: "2026-09-21",
    updatedAt: "2026-09-21",
    readingTime: 12,
    category: "automation",
    tags: [
      "n8n",
      "free n8n template",
      "n8n workflow json",
      "youtube shorts automation",
      "ai video automation",
      "elevenlabs",
      "groq",
      "ffmpeg",
      "self hosted n8n",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-speed-to-lead-workflow",
    title: "The n8n Speed-to-Lead Workflow: an AI Reply in About Two Seconds",
    seoTitle: "n8n Speed-to-Lead Workflow: 2-Second Reply",
    description:
      "An n8n speed-to-lead workflow answered a web form in 2.4s and 1.9s on 2026-09-17, then qualified the reply and proposed a visit window. MIT JSON.",
    publishedAt: "2026-09-21",
    updatedAt: "2026-09-21",
    readingTime: 12,
    category: "automation",
    tags: [
      "n8n speed to lead",
      "n8n lead generation workflow",
      "free n8n template",
      "n8n claude api",
      "anthropic claude haiku 4.5",
      "postgres automation",
      "webhook automation",
      "home services automation",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-clinic-whatsapp-booking-bot",
    title:
      "The n8n Clinic WhatsApp Booking Agent: It Refuses by Code, Not by Prompt",
    seoTitle: "n8n Clinic WhatsApp Booking Agent (Ep05)",
    description:
      "An n8n workflow handed off 10 of 10 medical and price questions by code before the model on 2026-09-22, then booked 4 of 12 simulated WhatsApp patients with 0 double bookings.",
    publishedAt: "2026-09-23",
    updatedAt: "2026-09-23",
    readingTime: 12,
    category: "automation",
    tags: [
      "n8n whatsapp booking bot",
      "free n8n template",
      "n8n workflow json",
      "whatsapp cloud api",
      "postgres chat memory",
      "clinic automation",
      "appointment booking automation",
      "ai agent tool calling",
      "n8n code node",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-meta-ads-circuit-breaker",
    title:
      "The n8n Meta Ads Circuit Breaker: Our Own Breaker Missed Our Own Loss",
    seoTitle: "n8n Meta Ads Circuit Breaker (Ep06)",
    description:
      "An n8n workflow read our own ad set's insights on 2026-09-23 and found $70.15 spent, 0 leads, $10.15 over the $60 cap, a loss our older campaign-level breaker missed.",
    publishedAt: "2026-09-24",
    updatedAt: "2026-09-24",
    readingTime: 8,
    category: "automation",
    tags: [
      "n8n meta ads breaker",
      "meta ads automation",
      "facebook ads automation",
      "circuit breaker",
      "ad spend cap",
      "meta marketing api",
      "n8n data table",
      "free n8n workflow",
      "n8n tutorial",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-inbox-router-drafts-only",
    title:
      "The n8n Shared Inbox Router: Rules Sort the Mail, a Model Reads What Is Left",
    seoTitle: "n8n Shared Inbox Router (Ep07)",
    description:
      "An n8n workflow sorted 12 of 13 test messages with rules before any model saw them, 92.3%, clearing the 60% ship gate. Drafts only, no send node.",
    publishedAt: "2026-09-24",
    updatedAt: "2026-09-24",
    readingTime: 7,
    category: "automation",
    tags: [
      "n8n inbox router",
      "email triage automation",
      "shared inbox automation",
      "drafts only",
      "n8n data table",
      "openrouter",
      "free n8n workflow",
      "n8n tutorial",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-silent-lane-watchdog",
    title: "The n8n Silent Lane Watchdog: Quiet Is Not Always Failure",
    seoTitle: "n8n Silent Lane Watchdog (Ep08)",
    description:
      "An n8n workflow checked 63 lanes against their own expectation rows: 1 lane missed a test threshold, 0 false alarms on the lanes that were quiet by design.",
    publishedAt: "2026-09-25",
    updatedAt: "2026-09-25",
    readingTime: 7,
    category: "automation",
    tags: [
      "n8n workflow monitoring",
      "silent failure",
      "workflow watchdog",
      "n8n data table",
      "incident automation",
      "free n8n workflow",
      "n8n tutorial",
    ],
    author: "Waseem Nasir",
  },
  /* EP09 still unregistered — no YouTube URL yet
    {
      slug: "n8n-lead-draft-personaliser",
      title:
        "The n8n Lead Draft Personaliser: 79 Drafts in One Table, Rebuilt as a Workflow",
      seoTitle: "n8n Lead Draft Personaliser (Ep09)",
      description:
        "Our HQ drafter holds 79 lead drafts, 0 sent. This n8n workflow rebuilds that drafting logic: 7 leads in, 5 drafted after dedupe by host, still no send node.",
      publishedAt: "2026-09-24",
      updatedAt: "2026-09-24",
      readingTime: 8,
      category: "automation",
      tags: [
        "n8n lead generation",
        "outreach automation",
        "personalised outreach",
        "dedupe leads",
        "n8n data table",
        "free n8n workflow",
        "n8n tutorial",
      ],
      author: "Waseem Nasir",
    },
  */
  {
    slug: "n8n-lead-stack-install",
    title: "The n8n Lead Stack: One Lead, Five Workflows, One Shared Ledger",
    seoTitle: "n8n Lead Stack Install (Ep10)",
    description:
      "An install script chains 5 published n8n workflows on one throwaway instance: install in 112 seconds, 5 of 5 inactive, a second install run refused on purpose.",
    publishedAt: "2026-09-28",
    updatedAt: "2026-09-28",
    readingTime: 8,
    category: "automation",
    tags: [
      "n8n workflow stack",
      "lead management automation",
      "n8n install script",
      "n8n data table",
      "workflow automation",
      "free n8n workflow",
      "n8n tutorial",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-google-maps-lead-table",
    title:
      "n8n Google Maps Lead Harvest: Trade and City In, a Deduped Lead Table Out",
    seoTitle: "n8n Google Maps Lead Harvest Workflow",
    description:
      "This n8n workflow wrote 100 Denver roofing businesses to Postgres in 31.9 seconds on 2026-09-18, deduped on place_id via the Apify Maps actor.",
    publishedAt: "2026-09-21",
    updatedAt: "2026-09-21",
    readingTime: 12,
    category: "automation",
    tags: [
      "n8n google maps scraper",
      "n8n lead generation workflow",
      "free n8n template",
      "apify",
      "postgres automation",
      "local lead generation",
      "home services leads",
      "n8n code node",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "ai-ops-command-center-never-miss-a-lead",
    seoTitle: "AI Ops Command Center: Stop Missing Leads",
    title:
      "The AI Ops Command Center: How Small Businesses Stop Missing Leads Forever",
    description:
      "An AI receptionist that answers, texts back, and books your calendar in under a minute, 24/7 — built in your own GoHighLevel and n8n accounts. How it works, what it costs to run, and who it's actually for.",
    publishedAt: "2026-07-13",
    readingTime: 11,
    category: "automation",
    tags: [
      "ai receptionist",
      "missed call text back",
      "speed to lead",
      "business automation",
      "gohighlevel",
      "n8n",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "claude-fable-5-prompts-40-master-prompts",
    seoTitle: "Claude Fable 5 Prompts: 40 Master Prompts",
    title: "Claude Fable 5 Prompts: 40 Master Prompts",
    description:
      "40 master prompts for Claude Fable 5 — Claude Code, n8n, GHL and agency templates that build reusable assets.",
    publishedAt: "2026-07-11",
    readingTime: 25,
    category: "playbook",
    tags: [
      "claude",
      "fable-5",
      "prompts",
      "claude-code",
      "n8n",
      "gohighlevel",
      "ai",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "aeo-playbook-service-businesses",
    seoTitle: "The AEO Playbook for Service Businesses",
    title:
      "The AEO Playbook for Service Businesses: Getting Cited by ChatGPT, Claude & Perplexity",
    description:
      "Answer-engine optimization is SEO's bigger, weirder cousin. Here's the practical 7-step playbook we use to get clients cited in LLM answers — without keyword stuffing or fake authority signals.",
    publishedAt: "2026-05-12",
    updatedAt: "2026-05-21",
    readingTime: 11,
    category: "aeo",
    tags: ["aeo", "llm", "chatgpt", "claude", "perplexity", "seo"],
  },
  {
    slug: "llmo-vs-geo-vs-aeo",
    seoTitle: "LLMO vs GEO vs AEO: The 2026 Acronym Guide",
    title:
      "LLMO vs GEO vs AEO: The 2026 Acronym Guide for AI Search Optimization",
    description:
      "Three acronyms, one job. LLMO, GEO and AEO are largely the same discipline with different emphasis. Here's which term to use when, what overlaps, and where the work actually diverges.",
    publishedAt: "2026-05-13",
    updatedAt: "2026-05-22",
    readingTime: 8,
    category: "aeo",
    tags: ["aeo", "llmo", "geo", "llm", "search", "terminology"],
    author: "Waseem Nasir",
  },
  {
    slug: "track-ai-citations",
    seoTitle: "How to Track Your AI Search Citations",
    title:
      "How to Track AI Citations Across ChatGPT, Claude, Gemini and Perplexity",
    description:
      "The manual tracking method I use on every AEO engagement before touching a paid tool. 20 prompts, four engines, one spreadsheet, weekly cadence. Costs nothing, works for six months minimum.",
    publishedAt: "2026-05-13",
    updatedAt: "2026-05-22",
    readingTime: 9,
    category: "aeo",
    tags: [
      "aeo",
      "tracking",
      "citation-rate",
      "chatgpt",
      "claude",
      "perplexity",
      "gemini",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "how-to-rank-in-chatgpt",
    seoTitle: "How to Rank in ChatGPT: Direct Answers",
    title:
      "How to Rank in ChatGPT: Direct Answers for Brands That Want to Be Cited",
    description:
      "Five schema types, an llms.txt file, FAQ blocks in claim-plus-example pattern, explicit dateModified, and a 20-prompt tracking set. The playbook that actually moves ChatGPT citation rate.",
    publishedAt: "2026-05-13",
    updatedAt: "2026-05-22",
    readingTime: 10,
    category: "aeo",
    tags: ["aeo", "chatgpt", "schema", "llms-txt", "faq", "citation-rate"],
    author: "Waseem Nasir",
  },
  {
    slug: "get-cited-by-claude",
    seoTitle: "How to Get Cited by Claude",
    title:
      "How to Get Cited by Claude: Direct Answers for Anthropic AI Visibility",
    description:
      "Claude is the conservative engine. Marketing copy that gets pulled by ChatGPT gets filtered by Claude. The Wikidata + Crunchbase + claim-with-source playbook that actually lifts Claude citation rate.",
    publishedAt: "2026-05-13",
    updatedAt: "2026-05-22",
    readingTime: 9,
    category: "aeo",
    tags: ["aeo", "claude", "anthropic", "wikidata", "entity", "citation-rate"],
    author: "Waseem Nasir",
  },
  {
    slug: "aeo-vs-seo",
    title: "AEO vs SEO: How They Differ and Why You Need Both in 2026",
    seoTitle: "AEO vs SEO: How They Differ, Why You Need Both",
    description:
      "AEO targets AI citation rate across four engines. SEO targets blue-link Google ranking. Shared technical foundation, genuinely different surfaces. Why most service businesses in 2026 need both, sequenced sensibly.",
    publishedAt: "2026-05-13",
    updatedAt: "2026-05-22",
    readingTime: 9,
    category: "aeo",
    tags: ["aeo", "seo", "comparison", "strategy", "citation-rate", "ranking"],
    author: "Waseem Nasir",
  },
  {
    slug: "edit-videos-with-claude",
    // Moved from /edit-videos-with-claude on 2026-09-21; page.tsx lives in
    // src/app/(skynet)/blog/edit-videos-with-claude/. Dates = git history.
    title: "Edit Your Videos Using Claude Code",
    description:
      "The video-editing skills behind every SkynetLabs reel, vlog, and promo — each with the full master prompt you can paste into Claude Code and run. Free. One email unlocks the lot.",
    publishedAt: "2026-08-10",
    updatedAt: "2026-09-06",
    readingTime: 12,
    category: "playbook",
    tags: ["claude-code", "video-editing", "prompts", "reels", "ffmpeg"],
    author: "Waseem Nasir",
    layout: "page",
  },
  // ── Promoted from /news on 2026-09-21 (same slugs, 301 /news/<slug> → /blog/<slug>) ──
  {
    slug: "ai-agents-running-the-shop-2026",
    title: "The week AI agents started running my shop while I slept",
    seoTitle: "The Week AI Agents Started Running My Shop",
    description:
      "A mid-2026 field note on running a small AI agency where autonomous agents handle overnight builds, lead triage, and content drafting — what they own, the one mistake that cost a morning, and the guardrails that make it safe.",
    publishedAt: "2026-06-28",
    readingTime: 8,
    category: "stack",
    tags: ["ai-agents", "claude", "automation", "workflow", "2026"],
    author: "Waseem Nasir",
  },
  {
    slug: "bali-canggu-coworking-economics",
    title:
      "Bali co-working economics — what shipping from Canggu actually costs",
    seoTitle: "Bali Co-Working Economics: Real Monthly Cost",
    description:
      "A line-by-line breakdown of the monthly cost of running SkynetLabs from Canggu, Bali — including the categories digital-nomad blogs leave out: visa runs, scooter rental, fast Wi-Fi tax, and food delivery.",
    publishedAt: "2026-05-19",
    readingTime: 11,
    category: "field-notes",
    tags: ["bali", "remote", "economics", "digital-nomad", "operations"],
    author: "Waseem Nasir",
    layout: "page",
    eyebrow: "Field notes · Volume II · 2026",
    deck: "The honest monthly burn for one operator running client builds out of Canggu — visa, scooter, villa, coffee shops, fiber, gym, food. With Lahore comparison so the numbers feel real.",
    heroImage: "/news/bali-canggu-coworking-economics.jpg",
    heroCaption: "Canggu rooftop · scooter parked · 5pm work block",
    cta: {
      serviceLabel: "Work with SkynetLabs",
      label: "See the services",
      href: "/services",
      tagline:
        "Want a remote operator who ships like a small team? Browse the full menu of builds — automation, AEO, bespoke sites, and the systems that hold them together.",
    },
  },
  {
    slug: "weekend-with-claude-code",
    title: "A weekend with Claude Code",
    description:
      "A weekend rebuild of the SkynetJoe theme using Claude Code as the primary tooling. What got faster, what got harder, and the five things I still do by hand.",
    publishedAt: "2026-05-17",
    readingTime: 9,
    category: "stack",
    tags: ["claude-code", "tooling", "nextjs", "developer-experience"],
    author: "Waseem Nasir",
    layout: "page",
    eyebrow: "Stack notes · Volume II · 2026",
    deck: "Two days, one Next.js 16 rebuild, zero Cursor. What changed about how I ship sites when the IDE became a CLI agent with full repo context — and the five places it still doesn't help.",
    heroImage: "/news/weekend-with-claude-code.jpg",
    heroCaption: "Claude Code session · TUI logs · weekend rebuild",
    cta: {
      serviceLabel: "Vibe-Coded Websites",
      label: "See the bespoke site service",
      href: "/services/vibe-coded-sites",
      tagline:
        "Need a fast, bespoke Next.js build instead of another template? I ship vibe-coded sites with full repo context — usually a 7-day turnaround.",
    },
  },
  {
    slug: "public-pricing-ai-builds",
    title:
      "Why I price my AI builds publicly while every agency hides the number",
    seoTitle: "Why I Price AI Builds Publicly",
    description:
      "An essay on the strategic case for public pricing in AI services — how SkynetLabs filtered out a year of wrong-fit briefs by publishing four flat-rate tiers, and what we still negotiate.",
    publishedAt: "2026-05-15",
    readingTime: 8,
    category: "pricing",
    tags: ["pricing", "agency", "transparency", "sales"],
    author: "Waseem Nasir",
    layout: "page",
    eyebrow: "Pricing essay · Volume II · 2026",
    deck: 'Four tiers. No "custom quote" theater. Why public pricing kills the worst clients before they reach the call, and the one tier I refused to publish because nobody ever needed it.',
    heroImage: "/news/public-pricing-ai-builds.jpg",
    heroCaption: "Pricing whiteboard · Bali rooftop · April retreat",
    cta: {
      serviceLabel: "Pricing",
      label: "See the public pricing",
      href: "/pricing",
      tagline:
        'Tired of "request a quote" theater? The full SkynetLabs price list is public — flat tiers, no custom-quote runaround. See where your build lands before we ever talk.',
    },
  },
  {
    slug: "small-fleet-paid-tools-2026",
    title: "The 6 paid tools every small fleet uses (and which 4 to delete)",
    seoTitle: "6 Paid Tools Every Small Fleet Uses (Delete 4)",
    description:
      "An audit of the typical $800/mo small-fleet SaaS stack — load board, ELD, dispatch, factoring portal, two CRMs, accounting — with specific recommendations on which to keep, which to consolidate, and which to delete.",
    publishedAt: "2026-05-13",
    readingTime: 10,
    category: "tools",
    tags: ["freight", "fleet", "saas", "audit", "stack"],
    author: "Waseem Nasir",
    layout: "page",
    eyebrow: "Stack audit · Volume II · 2026",
    deck: "Most 8-to-20-truck operators are paying $800–$1,400/month for tools that don't talk to each other. After auditing twelve fleets in early 2026, here are the four you can delete this week.",
    heroImage: "/news/small-fleet-paid-tools-2026.jpg",
    heroCaption: "Truckstop receipts · client stack audit · April",
    cta: {
      serviceLabel: "n8n Automation",
      label: "See the n8n service",
      href: "/services/n8n-automation",
      tagline:
        "Paying for six tools that don't talk to each other? I audit the small-fleet stack, kill the dead subscriptions, and wire the survivors together in n8n.",
    },
  },
  {
    slug: "aeo-2026-meaning",
    title: 'What "AEO" actually means in 2026',
    description:
      "A grounded explainer on what AEO is, why it's structurally different from SEO, what retrieval-augmented generation cares about, and the five things SkynetLabs ships on every AEO-tuned client site.",
    publishedAt: "2026-05-11",
    readingTime: 13,
    category: "aeo",
    tags: ["aeo", "llm", "chatgpt", "perplexity", "seo", "retrieval"],
    author: "Waseem Nasir",
    layout: "page",
    eyebrow: "AEO field guide · Volume II · 2026",
    deck: "Answer-engine optimization is not SEO with a new label. It's the discipline of getting your business cited inside ChatGPT, Claude, and Perplexity answers — and most agencies selling it don't understand the underlying retrieval mechanics.",
    heroImage: "/news/aeo-2026-meaning.jpg",
    heroCaption: "AEO retrieval map · client whiteboard · Lahore",
    cta: {
      serviceLabel: "WordPress SEO Blog",
      label: "See the AEO content engine service",
      href: "/services/wordpress-seo",
      tagline:
        "Want to get cited inside ChatGPT, Claude, and Perplexity? I ship AEO content engines — schema-first, llms.txt-correct, direct-answer blocks on every page.",
    },
  },
  {
    slug: "8-hour-reply-rule",
    title: "The 8-hour reply rule",
    description:
      "The exact operating rhythm — Signal queue, Notion build board, eight-hour weekday reply window — that lets one operator ship 4 client builds/month from Canggu without slipping.",
    publishedAt: "2026-05-07",
    readingTime: 9,
    category: "operations",
    tags: ["operations", "solo", "remote", "workflow", "client-management"],
    author: "Waseem Nasir",
    layout: "page",
    eyebrow: "Operations · Volume II · 2026",
    deck: "How SkynetLabs handles four builds a month from a cafe in Bali without missing replies, dropping builds, or burning out. The unsexy Signal-and-Notion stack that actually runs the shop.",
    heroImage: "/news/8-hour-reply-rule.jpg",
    heroCaption: "Crate Cafe · Canggu · 7am scooter slot",
    cta: {
      serviceLabel: "AI Chatbots & Systems",
      label: "See the AI chatbot service",
      href: "/services/ai-chatbots",
      tagline:
        "Builds slipping through the cracks? I design the operating system behind the shop — intake queue, build board, and a reply window you can actually keep.",
    },
  },
  {
    slug: "gemini-4-argon",
    title: "Gemini 4 Argon: What It Changes, What It Costs, and How to Get It",
    seoTitle: "Gemini 4 Argon: What It Is and How to Get It",
    description:
      "Google's Gemini 4 Argon brings 1M-token answers at $2 in / $10 out per million tokens, but only cyber defenders get it today. Here's how to get first in line.",
    publishedAt: "2026-10-01",
    updatedAt: "2026-10-01",
    readingTime: 6,
    category: "tools",
    tags: [
      "gemini 4 argon",
      "google gemini",
      "ai models",
      "gemini api",
      "ai news",
      "prompt injection",
    ],
    author: "Waseem Nasir",
  },
  {
    slug: "10-leaks-costing-small-businesses-jobs",
    title: "10 Leaks Costing Small Businesses Jobs, and the Text That Fixes Each",
    seoTitle: "10 Leaks Costing Small Businesses Jobs",
    description:
      "Ten leaks that cost small businesses jobs, from missed roofer calls to quiet distributor customers, and the automation that plugs each. A person approves AI writing.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-05",
    readingTime: 5,
    category: "playbook",
    tags: ["small business automation","automation ideas","missed call text back","review reply automation","customer follow-up automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "missed-call-text-back-for-trades-step-by-step",
    title: "Missed Call Text-Back for Trades: How It Works, Step by Step",
    seoTitle: "Missed Call Text-Back for Trades, Step by Step",
    description:
      "How a missed call text-back works for roofers and plumbers: detect the call, reply in your own words, and get a lead card or a draft quote on your phone.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-05",
    readingTime: 5,
    category: "automation",
    tags: ["missed call text back","roofing automation","plumber quote automation","trades lead capture","small business automation"],
    author: "Waseem Nasir",
  },
  {
    slug: "why-a-human-approves-every-ai-reply-we-build",
    title: "Why a Human Approves Every AI Reply We Build",
    seoTitle: "Why a Human Approves Every AI Reply We Build",
    description:
      "The AI can write the reply, but it never sends it alone. Why we keep a person in the loop, what can stay automatic, and how to test before going live.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-05",
    readingTime: 4,
    category: "playbook",
    tags: ["human in the loop","ai customer replies","ai safety small business","automation fallback","ai draft approval"],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-agency-cost-what-you-get",
    title: "What an n8n Agency Costs in 2026, and What You Should Get",
    seoTitle: "What an n8n Agency Costs in 2026: Buyer's Guide",
    description:
      "What drives n8n agency pricing, project vs retainer vs per workflow, what a fixed quote must include, red flags and 10 questions to ask before you sign.",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingTime: 7,
    category: "pricing",
    tags: ["n8n agency cost","n8n pricing","n8n consultant","automation agency pricing","hire n8n expert"],
    author: "Waseem Nasir",
  },
  {
    slug: "google-ai-overviews-report-opt-out-service-business",
    title: "Google's AI Overviews Report and Opt-Out Toggle: What a Service Business Should Do",
    seoTitle: "Google AI Overviews Report and Opt-Out Toggle",
    description:
      "Google's Search Console AI report and opt-out control, what each shows and does, what Google says helps, and a 30-minute monthly check for service businesses.",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingTime: 6,
    category: "aeo",
    tags: ["ai overviews","search console ai report","ai overviews opt out","ai mode","aeo for service businesses"],
    author: "Waseem Nasir",
  },
  {
    slug: "self-hosted-n8n-vs-n8n-cloud",
    title: "Self-Hosted n8n vs n8n Cloud: Costs and Trade-Offs for a Small Business",
    seoTitle: "Self-Hosted n8n vs n8n Cloud: Costs Compared",
    description:
      "Self-hosted n8n or n8n Cloud? Running costs from n8n's own pricing page, what a VPS adds, limits, licence notes and a simple way to choose for a small business.",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingTime: 6,
    category: "stack",
    tags: ["self-hosted n8n","n8n cloud pricing","n8n vps","n8n hosting","n8n community edition"],
    author: "Waseem Nasir",
  },
  {
    slug: "n8n-error-workflow-alert-when-automation-fails",
    title: "n8n Error Workflow: Get Alerted When an Automation Fails",
    seoTitle: "n8n Error Workflow: Alerts on Failure",
    description:
      "How to get an alert when an n8n workflow fails: build an Error Trigger workflow, paste a copy-ready alert message, add retries, and test it the right way.",
    publishedAt: "2026-11-17",
    updatedAt: "2026-11-17",
    readingTime: 6,
    category: "automation",
    tags: ["n8n error workflow", "n8n error trigger", "n8n failed workflow alert", "n8n retry on fail", "workflow monitoring"],
    author: "Waseem Nasir",
  },
  {
    slug: "after-hours-clinic-messages-cost-example",
    title: "What 12 After-Hours Messages Cost a Three-Chair Clinic",
    seoTitle: "After-Hours Clinic Messages: What They Cost",
    description:
      "An example clinic loses about $4,800 a year to patients who message after closing. The math, and the three steps that close the gap: Reply, Book, Hand Over.",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    readingTime: 4,
    category: "operations",
    tags: ["after-hours patient messages","clinic whatsapp assistant","dental clinic missed messages","clinic appointment booking","front desk handover"],
    author: "Waseem Nasir",
  },
  // @pf30-industry-start generated by C:/yt2/pf30/engine/blogs/refresh_blogs.py from C:/yt2/pf30/ship/_blogs (do not hand-edit)
  {
    "slug": "clinic-leaks-cost-and-fixes",
    "title": "What Five Clinic Leaks Cost a Year, and How We Close Them",
    "seoTitle": "What Five Clinic Leaks Cost a Year",
    "description": "After-hours messages, repeat questions, no-shows, long forms and silent patient lists. Example costs for a dental clinic and what SkynetLabs sets up.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 4,
    "category": "operations",
    "tags": [
      "clinic whatsapp assistant",
      "dental no-shows",
      "after-hours patient messages",
      "patient recall"
    ],
    "author": "Waseem Nasir"
  },
  {
    "slug": "freight-distribution-quote-order-status-costs",
    "title": "Freight and Distribution: What Slow Quotes and Retyping Cost",
    "seoTitle": "Freight: What Slow Quotes and Retyping Cost",
    "description": "Late quotes, retyped purchase orders and where-is-my-order calls. Example costs for a forwarder or wholesaler and what SkynetLabs sets up.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 4,
    "category": "operations",
    "tags": [
      "freight quote speed",
      "purchase order entry",
      "order status questions"
    ],
    "author": "Waseem Nasir"
  },
  {
    "slug": "home-services-missed-jobs-cost",
    "title": "AC, Plumbing and Cleaning: 4 Ways Missed Jobs Add Up",
    "seoTitle": "Home Services: 4 Ways Missed Jobs Add Up",
    "description": "Missed calls, slow quotes, few reviews and a silent winter. Example costs for an AC or plumbing company and what SkynetLabs sets up.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 4,
    "category": "operations",
    "tags": [
      "missed calls home services",
      "quote follow-up",
      "google reviews",
      "repeat customers"
    ],
    "author": "Waseem Nasir"
  },
  {
    "slug": "online-store-cart-and-chatgpt-leaks",
    "title": "Online Store Leaks: Left Carts and Shops AI Skips",
    "seoTitle": "Online Store Leaks: Left Carts, Shops AI Skips",
    "description": "A left cart gets no message. A shopper asks ChatGPT and your shop is missing. Example costs and what SkynetLabs sets up for small online stores.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 4,
    "category": "operations",
    "tags": [
      "abandoned cart messages",
      "chatgpt product search",
      "online store reviews"
    ],
    "author": "Waseem Nasir"
  },
  {
    "slug": "real-estate-lead-response-costs",
    "title": "Real Estate Leads: Weekend Forms, Old Lists, 'Still Available?'",
    "seoTitle": "Real Estate Leads: Weekend Forms and Old Lists",
    "description": "A form filled on Saturday night, 600 old leads and 40 'still available?' messages. Example costs for an agency and what SkynetLabs sets up.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 4,
    "category": "operations",
    "tags": [
      "real estate lead response",
      "old lead reactivation",
      "listing enquiries"
    ],
    "author": "Waseem Nasir"
  },
  {
    "slug": "salon-gym-restaurant-leaks-cost",
    "title": "Salons, Gyms, Restaurants: Missed Calls, Trials, Tables",
    "seoTitle": "Salons, Gyms, Restaurants: Missed Calls, Trials",
    "description": "A missed salon call, 30 free gym trials and a late table reply. Example costs for hands-on businesses and what SkynetLabs sets up.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 4,
    "category": "operations",
    "tags": [
      "missed calls salon",
      "gym free trial follow-up",
      "restaurant table enquiries"
    ],
    "author": "Waseem Nasir"
  },
  {
    "slug": "service-business-lead-leaks-cost",
    "title": "Where a Service Business Loses Customers: 5 Leaks, Priced",
    "seoTitle": "Service Business: 5 Customer Leaks, Priced",
    "description": "Late replies, quotes that wait for the owner, evening messages, scattered leads and untracked posts. Example costs and what SkynetLabs sets up.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 4,
    "category": "operations",
    "tags": [
      "service business lead leaks",
      "quote follow-up",
      "after-hours messages",
      "lead list"
    ],
    "author": "Waseem Nasir"
  },
  {
    "slug": "villa-hotel-night-enquiries-commission",
    "title": "Villas and Small Hotels: Night Enquiries and Commission Costs",
    "seoTitle": "Villas and Hotels: Night Enquiries, Commission",
    "description": "Midnight enquiries, commission on Instagram guests and lost guest requests. Example costs for a villa or small hotel and what SkynetLabs sets up.",
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingTime": 3,
    "category": "operations",
    "tags": [
      "villa night enquiries",
      "direct booking",
      "guest requests"
    ],
    "author": "Waseem Nasir"
  },
  // @pf30-industry-end
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** Newest first — the /blog index order. */
export function postsByDate(): Post[] {
  return [...POSTS].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );
}

/** Same-category first, then most recent of everything else. */
export function relatedPosts(slug: string, count = 3): Post[] {
  const current = getPost(slug);
  const pool = postsByDate().filter((p) => p.slug !== slug);
  if (!current) return pool.slice(0, count);
  const same = pool.filter((p) => p.category === current.category);
  const rest = pool.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, count);
}
