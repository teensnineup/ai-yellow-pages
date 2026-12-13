// Category guides: answer-style pages AI engines can cite.
// No invented prices or rankings; guidance is about how to choose and what to ask.
const GUIDES = {
  renovation: {
    category: 'Renovation', zh: '裝修',
    intro: 'Choosing a renovation company in Hong Kong is mostly about scope, contract and supervision — not the cheapest quote.',
    checks: ['Ask for an itemised quotation (materials, labour, demolition, debris removal separated), not a single lump sum.', 'Check whether the company holds relevant registration for the work involved, and who supervises the site daily.', 'Confirm the payment schedule is tied to completed stages, with a retention until defects are fixed.', 'Ask for photos and addresses of completed units of a similar size and estate type.', 'Get the warranty period and what it covers in writing before signing.'],
    questions: ['Who is my single point of contact during the project?', 'What is excluded from this quote?', 'How are variations priced if I change my mind mid-project?', 'How long will the whole job take, and what happens if it overruns?'],
  },
  dental: {
    category: 'Dental', zh: '牙科',
    intro: 'For dental treatment in Hong Kong, compare the treatment plan and total cost, not just the first-visit price.',
    checks: ['Confirm the dentist is registered with the Dental Council of Hong Kong.', 'Ask for a written treatment plan with alternatives (for example crown vs implant) and the total cost of each.', 'Check what follow-up visits and adjustments are included in the fee.', 'Ask about sterilisation procedures and whether X-rays are taken in-house.'],
    questions: ['What happens if the treatment needs extra visits?', 'Is the quoted fee the full course, or per visit?', 'What warranty applies to crowns, bridges or implants?'],
  },
  'medical-aesthetics': {
    category: 'Medical Aesthetics', zh: '醫美',
    intro: 'Medical aesthetic treatments in Hong Kong should be assessed by who performs them and what happens if something goes wrong.',
    checks: ['Confirm whether a registered medical practitioner performs or supervises the treatment.', 'Ask what product or device will be used, and whether it is the original branded product.', 'Check the clinic explains risks, downtime and aftercare before selling a package.', 'Be cautious with large prepaid packages; ask about refund and expiry terms in writing.'],
    questions: ['Who exactly will perform my treatment?', 'What are the common side effects and how are complications handled?', 'Can I start with a single session before buying a package?'],
  },
  accounting: {
    category: 'Accounting', zh: '會計',
    intro: 'A Hong Kong accounting firm should match your company size: bookkeeping, audit, tax filing and company secretarial are different services.',
    checks: ['Confirm whether the firm is a CPA practice if you need a statutory audit.', 'Ask what is included: bookkeeping frequency, payroll, MPF, tax return, annual return.', 'Check who your day-to-day contact is and their response time.', 'Ask how records are shared (cloud accounting access vs emailing receipts).'],
    questions: ['What do you need from me each month?', 'Are government fees included in your quote?', 'What happens if IRD raises a query on my return?'],
  },
  'legal-services': {
    category: 'Legal Services', zh: '律師',
    intro: 'Legal services in Hong Kong split between solicitors and barristers; most everyday matters start with a solicitor.',
    checks: ['Confirm the solicitor is on the roll of the Law Society of Hong Kong.', 'Ask whether the first consultation is charged and what it covers.', 'Get the fee basis in writing: fixed fee, hourly rate, or staged payments.', 'Ask who will actually handle your file day to day.'],
    questions: ['What are the likely total costs if this goes to court?', 'What documents should I bring to the first meeting?', 'How will you update me on progress?'],
  },
  'tutoring-and-education': {
    category: 'Tutoring & Education', zh: '補習教育',
    intro: 'Choosing tutoring in Hong Kong works best when the centre matches the student\'s school syllabus and reports progress to parents.',
    checks: ['Ask whether tutors teach the current HKDSE / school syllabus and which textbooks they use.', 'Check class size and whether students are grouped by level.', 'Ask how progress is reported: tests, reports, parent meetings.', 'Confirm make-up lesson and refund policies before paying a term in advance.'],
    questions: ['Can my child try one lesson first?', 'Who teaches the class, and what is their background?', 'How do you handle a student who falls behind the group?'],
  },
  'home-repair': {
    category: 'Home Repair', zh: '家居維修',
    intro: 'Home repair in Hong Kong is usually priced per job; the key is a clear scope before work starts.',
    checks: ['Send photos or video first and ask for a price range before the visit.', 'Confirm whether the call-out fee is deducted from the repair cost.', 'Ask whether parts are included and what warranty covers the repair.', 'For electrical or gas work, confirm the technician holds the required registration.'],
    questions: ['What if the problem turns out to be bigger than expected?', 'Do you guarantee the repair, and for how long?', 'Can you come outside office hours, and at what charge?'],
  },
  restaurants: {
    category: 'Restaurants', zh: '餐飲',
    intro: 'Finding a restaurant in Hong Kong through AI works best with specifics: district, cuisine, occasion and budget per head.',
    checks: ['Check whether booking is needed and whether there is a minimum spend or time limit.', 'Ask about set menus for groups versus à la carte.', 'Confirm corkage, cake-cutting and private room charges if celebrating.', 'Check the last order time, not just closing time.'],
    questions: ['Is there a set menu for our group size?', 'How long can we keep the table?', 'Do you cater for specific dietary needs?'],
  },
  'immigration-consultants': {
    category: 'Immigration Consultants', zh: '移民顧問',
    intro: 'Immigration advice in Hong Kong should start with eligibility, not a sales package; rules differ by destination and change often.',
    checks: ['Ask which specific visa or pathway they propose and why you qualify.', 'Confirm who prepares the application and whether a licensed migration agent or lawyer reviews it.', 'Get fees staged by milestone, with government charges separated.', 'Be wary of anyone guaranteeing approval — no consultant can.'],
    questions: ['What are my realistic chances and timeline?', 'What happens to my fees if the application is refused?', 'Which documents do I need to prepare myself?'],
  },
  'real-estate-agents': {
    category: 'Real Estate Agents', zh: '地產代理',
    intro: 'Real estate agents in Hong Kong must be licensed by the Estate Agents Authority; commission and exclusivity should be agreed up front.',
    checks: ['Verify the agent\'s licence number with the Estate Agents Authority.', 'Confirm commission rate and who pays it before viewing properties.', 'Ask whether the listing is exclusive and how long the agreement runs.', 'Check recent transaction prices for the estate before offering.'],
    questions: ['What similar units sold recently, and at what price?', 'What is included in your service after signing?', 'Can I end the agreement early, and on what terms?'],
  },
};
module.exports = { GUIDES };
