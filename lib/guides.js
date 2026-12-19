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
  'cross-border-private-car-service': {
    category: 'Cross-border private car service', zh: '跨境包車',
    intro: 'Booking a cross-border private car between Hong Kong and the mainland is mostly about permits, inclusions and timing at the border — not just the headline fare.',
    checks: ['Confirm the vehicle holds the permits needed for the route and border crossing you plan to use.', 'Ask what the fare includes: tolls, parking, waiting time, extra stops and luggage.', 'Check passenger and luggage capacity for the actual vehicle, not a generic class.', 'Confirm pickup point, driver contact method and what happens if the border crossing is delayed.', 'Get the cancellation and change terms in writing before paying a deposit.'],
    questions: ['Which border crossing will we use, and do passengers stay in the car?', 'Is the quoted fare all-in, or are tolls and parking extra?', 'How long will the driver wait if we are delayed?', 'What happens if I need to change the pickup time?'],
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
  'cross-border-private-car-service': { intro:'訂香港往返內地跨境包車，關鍵係車輛牌照、收費包啲咩同過關時間，唔係淨睇標價。',
    checks:['確認車輛持有你打算用嘅路線同口岸所需牌照。','問收費包唔包路費、泊車、等候時間、中途停站同行李。','確認實際車輛嘅乘客同行李容量，唔係淨睇車型級別。','確認上車地點、司機聯絡方法，同過關延誤點處理。','俾訂金前，取消同改期條款要書面寫明。'],
    questions:['會用邊個口岸，乘客要唔要落車過關？','報價係全包，定路費泊車另計？','我哋遲到，司機等幾耐？','要改上車時間點處理？'] },
};
module.exports.ZH = ZH;

// Real answers to each guide question (same order as questions above).
// Guidance only — no invented prices, rankings or business claims.
const ANSWERS = {
  renovation: [
    'One named person who answers for progress, variations and defects — if the company will not name one, supervision is usually shared and problems get passed around.',
    'Common exclusions are demolition, debris removal, electrical and plumbing re-routing, and making good after other trades. Anything excluded will be priced later as a variation.',
    'Variations should be priced from rates agreed in the contract, and approved by you in writing before the extra work starts — not added to the final bill afterwards.',
    'A full flat renovation typically runs in weeks to a few months depending on scope. Put the completion date and what happens on overrun (for example daily compensation) in the contract.',
  ],
  dental: [
    'Extra visits may be charged per visit or included in the course fee — ask which before treatment starts, and get it in the written plan.',
    'Always confirm whether a quote is the full course or per visit; implant and orthodontic quotes in particular often exclude later stages.',
    'Crowns, bridges and implants usually carry a warranty of a few years against defects, but not against damage from grinding or poor hygiene. Ask for the terms in writing.',
  ],
  'medical-aesthetics': [
    'For injectables and energy-based devices, a registered medical practitioner should perform or directly supervise the treatment; a therapist-only setup is a warning sign.',
    'Common effects include redness, swelling and bruising for a few days. The clinic should explain its complication protocol and who you contact after hours before you pay.',
    'Yes — a reputable clinic will sell a single session first. Refusing single sessions and pushing large prepaid packages is a sales tactic, not a clinical need.',
  ],
  accounting: [
    'Typically monthly bank statements, sales and expense invoices, and payroll details. A firm that gives you a fixed monthly checklist is easier to work with than one that chases ad hoc.',
    'Often not — business registration, annual return and other government fees are usually charged on top. Ask for an all-in annual figure.',
    'The firm should draft the reply and represent you with the Inland Revenue Department; confirm whether responding to IRD queries is included in the fee or charged separately.',
  ],
  'legal-services': [
    'It depends on the matter and whether it settles; a solicitor should give a staged estimate (advice, negotiation, court) and update it as the case develops.',
    'Identity documents and everything relevant to the matter — contracts, correspondence, court papers. Bring originals plus copies, in date order if you can.',
    'Expect updates at each milestone and copies of key correspondence. Agree the update method and frequency at the first meeting.',
  ],
  'tutoring-and-education': [
    'Most centres offer a trial lesson, sometimes charged and deducted on enrolment. If a centre refuses any trial, ask why before prepaying a term.',
    'Ask for the tutor\u2019s subject background and teaching experience with the same syllabus and exam; centres should be able to say who teaches each class.',
    'Good centres re-group by level, offer make-up or catch-up sessions, and report to parents early — not only at term end.',
  ],
  'home-repair': [
    'The technician should stop, show you the problem, and quote the extra work before proceeding. Agree this rule when booking.',
    'Reputable repairers guarantee their labour for a period (often 30–90 days) and pass through parts warranties; get the period on the invoice.',
    'Many offer evening or weekend call-outs at a higher charge. Confirm the surcharge and whether the call-out fee is deducted from the repair cost.',
  ],
  restaurants: [
    'Many Hong Kong restaurants offer set menus for groups of 8–12, which usually beat à la carte on price per head. Ask for the set menu and minimum spend when booking.',
    'Popular venues often set a seating time limit (commonly 90 minutes to 2 hours) at peak hours. Confirm when reserving, especially for celebrations.',
    'Most can handle common requirements such as vegetarian or no-pork if told in advance; for allergies, confirm with the restaurant directly before booking.',
  ],
  'immigration-consultants': [
    'A credible consultant assesses eligibility first, names the specific pathway, and gives a timeline based on current processing times — not a guaranteed outcome.',
    'Fees are usually staged by milestone; ask which stages are refundable if the application is refused, and get it in the engagement letter.',
    'Identity, education, employment and funds documents are normally prepared by you; the consultant reviews, translates where needed, and lodges the application.',
  ],
  'real-estate-agents': [
    'Agents can pull recent transaction records for the estate; cross-check with the Land Registry or bank valuations before offering.',
    'Typically viewing arrangement, price negotiation, provisional agreement, and coordination through completion. Confirm whether the agent also handles rental management if you plan to let.',
    'Exclusive agreements usually run for a fixed term; early termination terms should be in the agreement you sign before marketing starts.',
  ],
  'cross-border-private-car-service': [
    'The crossing depends on the vehicle\u2019s permits and your destination; on most private-car routes passengers stay in the vehicle for both checkpoints, but confirm for your route.',
    'Headline fares may exclude tolls, parking and waiting. Ask for an all-in quote listing what is included before paying a deposit.',
    'Waiting policies vary — commonly 30–60 minutes free at pickup, then charged per hour. Get the free waiting time and overtime rate in writing.',
    'Most operators allow changes with advance notice; late changes may incur a fee or forfeit the deposit. Confirm the cutoff time when booking.',
  ],
};
const ZH_ANSWERS = {
  renovation: [
    '要有一個具名負責人跟進進度、加減工程同執漏；如果公司唔肯指明邊個負責，通常即係冇專人監工，出事會互相推諉。',
    '常見唔包嘅項目包括清拆、清泥頭、改電改喉，同其他工種完工後嘅修補。唔包嘅嘢之後會以加工程形式收費。',
    '加減工程應該按合約預先定好嘅單價計，而且要你書面批准先開工，唔好做完先喺尾數度加。',
    '全屋裝修視乎範圍通常要幾星期至幾個月。完工日期同延誤點處理（例如每日賠償）要寫入合約。',
  ],
  dental: [
    '加次數可能逐次收費，亦可能包喺療程費入面；開始治療前問清楚，並寫入書面計劃。',
    '一定要確認報價係成個療程定逐次計；植牙同矯齒報價尤其經常唔包後期階段。',
    '牙套、牙橋同植牙通常有幾年保養，包工藝缺陷，但唔包磨牙或口腔衛生差造成嘅損壞。條款要書面寫明。',
  ],
  'medical-aesthetics': [
    '注射同能量儀器療程應該由註冊醫生親自做或者直接監督；只有治療師操作係警號。',
    '常見反應包括幾日紅腫瘀青。俾錢之前，診所應該講明出事點處理同非辦公時間聯絡邊個。',
    '可以——正規診所會俾你先做一次。唔肯單次、硬推大額預繳套票係銷售手法，唔係療程需要。',
  ],
  accounting: [
    '通常係每月銀行月結單、銷售同支出單據、薪酬資料。有固定每月清單嘅公司，比臨時追文件嘅易跟好多。',
    '多數唔包——商業登記、周年申報等政府費用通常另計。要求一個全年全包價。',
    '會計公司應該幫你草擬回覆同代表你同稅務局溝通；確認回覆稅局查詢包唔包喺收費入面，定另行收費。',
  ],
  'legal-services': [
    '視乎案件性質同會唔會和解；律師應該俾分階段估算（諮詢、談判、上庭），並隨案件進展更新。',
    '身份證明文件同所有相關資料——合約、往來信件、法庭文件。帶正本加副本，最好按日期排好。',
    '每個重要階段應該有匯報同重要信件副本。第一次見面就講明匯報方式同頻率。',
  ],
  'tutoring-and-education': [
    '大部分補習社有試堂，有啲收費但報名時扣返。如果完全唔俾試堂，預繳一學期前問清楚點解。',
    '問導師嘅科目背景同教同一課程、同一考試嘅經驗；補習社應該講得出邊班由邊個教。',
    '好嘅補習社會按程度重新分班、安排補堂，並及早向家長匯報，唔係等學期末先講。',
  ],
  'home-repair': [
    '師傅應該停低、俾你睇問題所在、報咗額外工程價先繼續。約上門時就講明呢個規矩。',
    '正規維修通常包人工保養一段時間（常見 30–90 日），零件保養跟供應商；保養期要寫喺單據。',
    '好多師傅有晚間或週末上門，收費較高。確認附加費，同上門費會唔會喺維修費扣返。',
  ],
  restaurants: [
    '好多香港餐廳為 8–12 人團體提供套餐，人均通常平過散叫。訂座時問套餐內容同最低消費。',
    '熱門餐廳繁忙時間常設用餐時限（常見 90 分鐘至 2 小時）。訂座時確認，慶祝場合尤其要問。',
    '提前講明嘅話，大部分餐廳可以照顧素食、唔食豬肉等常見需要；食物敏感就要訂座前直接同餐廳確認。',
  ],
  'immigration-consultants': [
    '可信嘅顧問會先評估資格、講明邊條途徑，並按現時審批時間俾時間表——唔會保證結果。',
    '費用通常按階段收；問清楚申請被拒時邊啲階段可退，並寫入聘用信。',
    '身份、學歷、工作同資金文件通常由你自己準備；顧問負責審核、需要時翻譯，同遞交申請。',
  ],
  'real-estate-agents': [
    '代理可以查同屋苑近期成交紀錄；出價前用土地註冊處或銀行估價交叉核對。',
    '通常包安排睇樓、議價、臨時買賣合約，同跟進到成交。如果你打算出租，確認代理包唔包租務管理。',
    '獨家代理協議通常有固定期限；提早終止條款應該寫喺你簽嘅協議入面，先好開始放盤。',
  ],
  'cross-border-private-car-service': [
    '用邊個口岸視乎車輛牌照同目的地；大部分包車路線乘客可以全程唔落車過兩個關口，但要就你嘅路線確認。',
    '標價可能唔包路費、泊車同等候。俾訂金前要求全包報價，列明包啲咩。',
    '等候政策各有不同——常見上車點免費等 30–60 分鐘，之後逐小時收費。免費等候時間同超時收費要書面寫明。',
    '大部分營運商容許提前通知改期；太遲改可能收費或沒收訂金。訂車時確認截止時間。',
  ],
};
module.exports.ANSWERS = ANSWERS;
module.exports.ZH_ANSWERS = ZH_ANSWERS;
