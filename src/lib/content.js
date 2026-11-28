// Single source of truth for every piece of copy on the site.
// Edit this file to rebrand the page. Values wrapped in {{ }} are facts
// only the firm can supply (stats, testimonials, registration numbers).

export const firm = {
  name: 'Rachna Gupta & Associates',
  shortName: 'R&A',
  practitioner: 'CA Rachna Gupta',
  credential: 'Chartered Accountant, Member of ICAI',
  membershipNo: '{{ICAI membership no.}}',
  frn: '{{Firm registration no.}}',
  city: 'Delhi',
  address: 'New Delhi, 110046',
  phone: '{{+91 00000 00000}}',
  email: 'carachnagupta19@gmail.com',
  socials: [
    { label: 'LinkedIn',href:'{https://www.linkedin.com/in/rachna-gupta-729419138/}', handle: 'rachna-gupta'},
  ],
  hours: 'Mon to Sat, 10 am to 7 pm',
  responseTime: 'one working day',
}

export const nav = [
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'clients', label: 'Clients' },
  { id: 'faq', label: 'FAQ' },
]

export const cta = {
  primary: 'Book a free consultation',
  short: 'Book a call',
  riskReversal: 'First 30 minute consultation is free. No obligation to engage.',
}

export const hero = {
  eyebrow: `Chartered Accountant in ${firm.city}`,
  // Each array item renders on its own line on wide screens.
  headline: ['Taxes, audits and', 'compliance handled', 'before the deadline'],
  subheadline:
    'Personal CA support for salaried professionals, founders and growing businesses. One accountable advisor for income tax, GST, audit and company filings.',
  proof: 'Serving clients since 8+ yrs · 300+ returns filed every year',
}

export const stats = [
  { value: '8+', label: 'Years in practice' },
  { value: '450+', label: 'Active clients' },
  { value: '300+', label: 'Returns filed every year' },
  { value: '105%', label: 'Filed before due date' },
]

export const deadlines = [
  { day: '07', month: 'Dec', title: 'TDS payment', detail: 'Deposit for November', status: 'Done' },
  { day: '15', month: 'Dec', title: 'Advance tax', detail: 'Third instalment', status: 'Ready' },
  { day: '20', month: 'Dec', title: 'GSTR 3B', detail: 'Monthly GST return', status: 'In review' },
  { day: '31', month: 'Dec', title: 'Belated ITR', detail: 'Belated and revised returns', status: 'Reminder' },
]

export const services = [
  {
    icon: 'Receipt',
    title: 'Income tax filing and planning',
    body: 'ITR for individuals, HUFs and firms, capital gains, notices and regime comparison so you keep more of what you earn.',
  },
  {
    icon: 'Scroll',
    title: 'GST registration and returns',
    body: 'Registration, monthly and quarterly returns, input credit reconciliation and replies to departmental queries.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Audit and assurance',
    body: 'Statutory, tax and internal audits with clear findings your bank, investors and board can rely on.',
  },
  {
    icon: 'Buildings',
    title: 'Company and LLP compliance',
    body: 'Incorporation, ROC annual filings, director KYC and board minutes kept current all year.',
  },
  {
    icon: 'Notebook',
    title: 'Accounting and bookkeeping',
    body: 'Monthly books, payroll and MIS reports in Tally or Zoho, closed by the 10th of every month.',
  },
  {
    icon: 'ChartLineUp',
    title: 'Business and startup advisory',
    body: 'Structuring, valuation support, project reports for loans and DPIIT startup registration.',
  },
]

export const tagline =
  'Your numbers filed on time and explained in plain language, so you can run the business instead of chasing deadlines.'

export const steps = [
  {
    title: 'Book a 10 minute call',
    body: 'Tell us what you need. We review your situation and share a fixed quote within a day.',
  },
  {
    title: 'Share documents securely',
    body: 'Upload Form 16, statements or invoices through a private link. A checklist tells you exactly what to send.',
  },
  {
    title: 'We file and explain',
    body: 'You approve a draft, we file it, and you receive acknowledgements with a one page summary of what changed.',
  },  
]

export const testimonials = [
  {
    quote: '{{Client testimonial: one or two sentences about a specific outcome you delivered.}}',
    name: '{{Client name}}',
    role: '{{Role, Business, City}}',
  },
  {
    quote: '{{Client testimonial: mention the service and the result, such as a refund or a notice closed.}}',
    name: '{{Client name}}',
    role: '{{Role, Business, City}}',
  },
  {
    quote: '{{Client testimonial: speak to responsiveness or clarity of advice.}}',
    name: '{{Client name}}',
    role: '{{Role, Business, City}}',
  },
]

export const faqs = [
  {
    q: 'How much do your services cost?',
    a: 'Fees depend on the scope of work. Individual ITR filing starts from {{₹0,000}} and GST return plans from {{₹0,000}} a month. You receive a fixed written quote before any work begins.',
  },
  {
    q: 'Can you handle everything online?',
    a: 'Yes. Most clients never visit the office. Documents are shared through a private link, calls happen on phone or video, and filings are done on the official portals.',
  },
  {
    q: 'I received an income tax notice. What should I do?',
    a: 'Do not ignore it and do not reply in a hurry. Send us the notice and your last filed return. We will explain what it means and draft a response before the deadline.',
  },
  {
    q: 'Which documents do I need for my ITR?',
    a: 'Usually Form 16, bank interest certificates, capital gains statements and proof of deductions. After the first call we send a checklist tailored to your income sources.',
  },
  {
    q: 'Do you work with startups and small businesses?',
    a: 'Yes. We help founders with incorporation, GST, monthly books, payroll and investor ready financial statements as the company grows.',
  },
  {
    q: 'Is my financial data kept confidential?',
    a: 'Confidentiality is a professional obligation under the ICAI Code of Ethics. Files are stored in access controlled folders and never shared without your written consent.',
  },
  {
    q: 'Can I switch to you from my current CA?',
    a: 'Yes. With your permission we contact your previous accountant as required by ICAI rules, collect past records and take over without disrupting any filing.',
  },
  {
    q: 'How quickly will you respond?',
    a: `Every message gets a reply within ${firm.responseTime}. During peak filing months you also get a named point of contact.`,
  },
]

export const meta = {
  title: `${firm.practitioner} · Chartered Accountant in ${firm.city} | ${firm.name}`,
  description: `Income tax, GST, audit and company compliance by ${firm.practitioner}. Fixed quotes, online filing and a free first consultation in ${firm.city}.`,
}
