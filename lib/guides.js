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

const ZH = {
  renovation: { intro:'喺香港揀裝修公司，關鍵係工程範圍、合約同監工，唔係邊間報價最平。',
    checks:['要求逐項報價（物料、人工、清拆、清泥頭分開列），唔好接受一口價。','查公司有冇相關工程註冊，同埋邊個每日監工。','付款要跟完成階段走，留尾數到執漏完成先俾。','要求睇同類單位面積同屋苑嘅完成相。','保養期同包咩，簽約前白紙黑字寫明。'],
    questions:['工程期間邊個係我唯一聯絡人？','報價唔包啲咩？','中途改設計點計加錢？','成個工程幾耐，延誤點處理？'] },
  dental: { intro:'喺香港睇牙科，要比較成個療程計劃同總費用，唔係淨睇第一次收費。',
    checks:['確認牙醫喺香港牙醫管理委員會註冊。','要求書面療程計劃，列明唔同方案（例如牙套定植牙）同總費用。','問清楚覆診同調整包唔包喺收費入面。','問消毒程序同診所有冇 X 光設備。'],
    questions:['療程要加次數點收費？','報價係成個療程定每次計？','牙套、牙橋、植牙有咩保養？'] },
  'medical-aesthetics': { intro:'喺香港做醫美，要睇邊個做療程，同出事嗰陣點處理。',
    checks:['確認係咪註冊醫生親自做或者監督療程。','問用咩產品或儀器，係咪原廠正貨。','睇診所有冇講風險、恢復期同護理先推銷套票。','大額預繳套票要小心，退款同到期條款要書面寫明。'],
    questions:['邊個幫我做療程？','常見副作用係咩，出事點處理？','可唔可以先做一次先買套票？'] },
  accounting: { intro:'香港會計公司要配合公司規模：記帳、審計、報稅、公司秘書係唔同服務。',
    checks:['需要法定審計嘅，確認係咪執業會計師事務所。','問包啲咩：記帳頻率、薪酬、強積金、報稅表、周年申報。','問日常聯絡人係邊個、回覆要幾耐。','問文件點交收（雲端會計定電郵單據）。'],
    questions:['每個月要我俾啲咩資料？','政府費用包唔包喺報價？','稅局查問我份報稅表點處理？'] },
  'legal-services': { intro:'香港法律服務分律師同大律師，大部分日常事務由律師開始。',
    checks:['確認律師喺香港律師會名冊。','問第一次諮詢收唔收費、包啲咩。','收費方式要書面寫明：定額、時薪定分階段。','問邊個實際跟你個檔案。'],
    questions:['如果上法庭，總費用大概幾多？','第一次見面要帶咩文件？','你會點樣匯報進度？'] },
  'tutoring-and-education': { intro:'喺香港揀補習，最重要係配合學校課程，同埋有向家長匯報進度。',
    checks:['問導師教唔教現行 HKDSE／學校課程、用咩教材。','睇班級人數，同有冇按程度分班。','問點匯報進度：測驗、報告、家長會。','預繳一學期前，確認補堂同退款政策。'],
    questions:['可唔可以先試一堂？','邊個教，背景係咩？','學生跟唔上成班點處理？'] },
  'home-repair': { intro:'香港家居維修通常逐單計價，關鍵係開工前講清楚範圍。',
    checks:['先影相或拍片，問咗價錢範圍先約上門。','確認上門費會唔會喺維修費扣返。','問包唔包零件、維修保養幾耐。','電器或氣體工程，確認師傅有相關註冊。'],
    questions:['問題大過預期點計？','維修有冇保養、保幾耐？','非辦公時間上門點收費？'] },
  restaurants: { intro:'用 AI 喺香港搵餐廳，講清楚地區、菜式、場合同人均預算最有效。',
    checks:['查要唔要訂座、有冇最低消費或用餐時限。','問團體套餐同散叫邊樣抵。','慶祝場合確認開瓶費、切餅費同包房收費。','查最後落單時間，唔係淨睇關門時間。'],
    questions:['我哋呢個人數有冇套餐？','張枱可以坐幾耐？','有冇照顧特別飲食需要？'] },
  'immigration-consultants': { intro:'喺香港問移民，應該由資格評估開始，唔係由銷售套票開始；各國規則唔同又成日變。',
    checks:['問佢建議邊條簽證或途徑，同你點解合資格。','確認邊個準備申請，有冇持牌移民顧問或律師審核。','費用按階段收，政府收費分開列。','聲稱保證批出嘅要小心，冇顧問保證得到。'],
    questions:['我實際機會同時間表係點？','申請被拒，費用點處理？','邊啲文件要我自己準備？'] },
  'real-estate-agents': { intro:'香港地產代理必須持有地產代理監管局牌照，佣金同獨家代理要事先講明。',
    checks:['向地產代理監管局查代理牌照號碼。','睇樓前確認佣金率同邊個俾。','問係咪獨家盤、協議期幾耐。','出價前查同屋苑近期成交價。'],
    questions:['同類單位近期成交價係幾多？','簽約後你嘅服務包啲咩？','可唔可以提早終止協議，條件係咩？'] },
};
module.exports.ZH = ZH;
