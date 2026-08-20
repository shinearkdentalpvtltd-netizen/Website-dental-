import { NAP } from "./site-config";

export type BlogSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite?: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Treatments" | "Prevention" | "Cost & Insurance" | "Kids & Family" | "Emergencies";
  readMinutes: number;
  publishedISO: string;
  updatedISO?: string;
  author: string;
  authorCredentials: string;
  heroEmoji: string;
  keywords: string[];
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
};

const AUTHOR = "Dr. Allan Jebaseeli";
const CREDS = "MDS, RT Nagar, Bengaluru";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "invisalign-vs-braces",
    title: "Invisalign vs. Braces in 2026: Which Is Right for You?",
    excerpt:
      "A practical, no-fluff comparison of cost, treatment time, comfort, and results — written by a Bengaluru dentist.",
    category: "Treatments",
    readMinutes: 7,
    publishedISO: "2026-01-14",
    updatedISO: "2026-05-02",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🦷",
    keywords: ["invisalign vs braces", "clear aligners", "orthodontics bengaluru"],
    sections: [
      { type: "p", text: "Choosing between Invisalign and traditional braces is one of the most common questions we hear. Both work — but the right fit depends on the complexity of your case, your lifestyle, and your budget." },
      { type: "h2", text: "The short answer" },
      { type: "p", text: "For mild to moderate crowding, spacing, or mild bite issues in adults and teens — Invisalign is usually the better experience. For severe rotations, large bite corrections, or younger growing patients, fixed braces still have the edge." },
      { type: "h2", text: "Treatment time" },
      { type: "ul", items: ["Invisalign: typically 6–18 months for most adults.", "Braces: typically 18–30 months depending on complexity.", "Wearing aligners 22+ hours/day is essential — under-wearing is the #1 cause of delays."] },
      { type: "h2", text: "Comfort and lifestyle" },
      { type: "p", text: "Aligners are removable, so eating, brushing, and flossing stay normal. Most patients report soreness for the first 2–3 days of each new tray, then nothing. Braces involve no compliance worry but require dietary changes and more frequent visits." },
      { type: "h2", text: "Cost in Bengaluru" },
      { type: "p", text: "In SF, Invisalign typically runs ₹1,50,000–₹3,00,000 and braces ₹30,000–₹80,000. Indian health policies rarely cover orthodontics. Some corporate OPD plans contribute a fixed annual amount; most patients use no-cost EMI instead." },
      { type: "h2", text: "Our recommendation" },
      { type: "p", text: "Start with a free consult. We'll take a 3D scan and show you exactly what your smile will look like at the end — before you commit." },
    ],
    faqs: [
      { q: "Does Invisalign work as well as braces?", a: "For mild to moderate cases — yes, the clinical outcomes are equivalent. For complex bite corrections, braces still have a small advantage." },
      { q: "How much do clear aligners cost without insurance?", a: "In Bengaluru, expect ₹1,50,000–₹3,00,000 for a full Invisalign case. We offer in-house monthly payment plans starting around ₹1,500/month." },
      { q: "Are aligners painful?", a: "Most patients feel pressure and mild soreness for 2–3 days when switching to a new tray, then it fades. It's much less intense than the soreness from braces tightening." },
    ],
    relatedSlugs: ["how-much-do-veneers-cost", "teeth-whitening-safe"],
  },
  {
    slug: "how-much-do-veneers-cost",
    title: "How Much Do Porcelain Veneers Cost in Bengaluru?",
    excerpt: "Real 2026 pricing, what drives the cost up or down, and how to avoid the most common mistakes when shopping for veneers.",
    category: "Cost & Insurance",
    readMinutes: 6,
    publishedISO: "2026-02-08",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "✨",
    keywords: ["veneers cost san francisco", "porcelain veneers price", "cosmetic dentistry"],
    sections: [
      { type: "p", text: "Porcelain veneers in Bengaluru range from ₹14,000 to ₹90,000 per tooth in 2026. Most smile makeovers involve 6–10 veneers, so the total typically falls between ₹1,20,000 and ₹2,75,000." },
      { type: "h2", text: "What drives the price" },
      { type: "ul", items: ["Material — premium feldspathic porcelain (most lifelike) costs more than pressed e.max.", "Lab — a top ceramist charges considerably more than a high-volume lab, and the difference shows in how natural the result looks.", "Dentist experience — cosmetic specialists with smile-design training charge a premium.", "Number of teeth — packages of 8+ usually come with a small per-unit discount."] },
      { type: "h2", text: "What to avoid" },
      { type: "p", text: "Be skeptical of ₹7,000/tooth offers. Either the lab is offshore, the prep is overly aggressive, or the porcelain is thin and prone to chipping within a few years." },
      { type: "h2", text: "Insurance and financing" },
      { type: "p", text: "Veneers are cosmetic, so no Indian health policy will cover them. We offer no-cost EMI over three, six or nine months, and can stage treatment across visits for larger cases." },
    ],
    faqs: [
      { q: "How long do veneers last?", a: "Quality porcelain veneers last 12–20+ years with good care. The biggest risks are grinding (we make a night guard) and trauma." },
      { q: "Do veneers ruin your teeth?", a: "Modern minimal-prep veneers remove only 0.3–0.5mm of enamel — much less than a crown. Your underlying tooth stays healthy." },
      { q: "Can I get just one veneer?", a: "Yes, but matching a single veneer to surrounding teeth is the hardest case in cosmetic dentistry. We do it often — but expect a longer process." },
    ],
    relatedSlugs: ["invisalign-vs-braces", "teeth-whitening-safe"],
  },
  {
    slug: "teeth-whitening-safe",
    title: "Is Teeth Whitening Safe? What Dentists Actually Recommend",
    excerpt: "Drugstore strips, LED kits, in-office sessions — here's what works, what's safe, and what's a waste of money.",
    category: "Treatments",
    readMinutes: 5,
    publishedISO: "2026-03-22",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🌟",
    keywords: ["teeth whitening safe", "professional whitening", "whitening strips"],
    sections: [
      { type: "p", text: "Yes — teeth whitening is safe when done correctly. The active ingredient (hydrogen peroxide or carbamide peroxide) has been studied for 30+ years with no evidence of long-term enamel damage at therapeutic concentrations." },
      { type: "h2", text: "What works (ranked)" },
      { type: "ul", items: ["In-office whitening (Zoom, KöR) — 6–8 shades in one visit. Best result, highest cost.", "Custom take-home trays — 4–6 shades over 2 weeks. Best value.", "Crest 3D Whitestrips Professional — 2–4 shades. Affordable, mild results.", "Charcoal, baking soda, LED gadgets from TikTok — mostly placebo, some abrasive risk."] },
      { type: "h2", text: "Sensitivity is the real side effect" },
      { type: "p", text: "About 1 in 3 patients gets temporary cold sensitivity. We pre-treat with potassium nitrate (Sensodyne) for a week before whitening — this cuts sensitivity dramatically." },
      { type: "h2", text: "Who shouldn't whiten" },
      { type: "p", text: "Whitening doesn't work on crowns, veneers, or fillings — they'll stay the same color. If you have visible front restorations, talk to us first." },
    ],
    faqs: [
      { q: "How long does whitening last?", a: "6–24 months depending on diet. Coffee, tea, red wine, and smoking re-stain teeth fastest. Touch-up trays at home keep results bright." },
      { q: "Does whitening damage enamel?", a: "No. Peroxide diffuses through enamel to lift stains but doesn't dissolve the mineral structure. Abrasive 'whitening' toothpastes are a bigger risk." },
      { q: "Can I whiten while pregnant?", a: "We recommend waiting until after pregnancy and breastfeeding — not because it's proven unsafe, but because it's never been formally studied in that population." },
    ],
    relatedSlugs: ["how-much-do-veneers-cost", "invisalign-vs-braces"],
  },
  {
    slug: "dental-implant-recovery",
    title: "Dental Implant Recovery: A Week-by-Week Timeline",
    excerpt: "What to expect from day 1 to month 6 — pain, food, work, and when you'll finally bite into an apple again.",
    category: "Treatments",
    readMinutes: 8,
    publishedISO: "2026-04-05",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🩺",
    keywords: ["dental implant recovery", "implant healing time", "after implant surgery"],
    sections: [
      { type: "p", text: "Dental implant recovery is far easier than most people expect. Most patients are back at work within 1–2 days. The long part of the journey is healing under the gum — but that's invisible." },
      { type: "h2", text: "Day 0–2: the recovery window" },
      { type: "ul", items: ["Mild swelling and bruising peaks at 48 hours.", "Pain is typically managed with ibuprofen alone.", "Stick to soft, cool foods — yogurt, smoothies, scrambled eggs.", "No rinsing, spitting, or straws for 24 hours."] },
      { type: "h2", text: "Week 1–2: back to normal" },
      { type: "p", text: "Soft tissue heals. You can eat most things, just chew on the opposite side. We see you at 10–14 days to check the site." },
      { type: "h2", text: "Month 1–4: osseointegration" },
      { type: "p", text: "The implant fuses to your jawbone. This is invisible from the outside. You'll often have a temporary crown or bridge during this time." },
      { type: "h2", text: "Month 4–6: final crown" },
      { type: "p", text: "Once the implant is fully integrated, we place the final crown. It looks, feels, and functions like a natural tooth — usually indistinguishable in photos." },
    ],
    faqs: [
      { q: "How painful is implant surgery?", a: "Most patients say it's less painful than a tooth extraction. We use long-acting numbing and prescribe ibuprofen — opioids are rarely needed." },
      { q: "When can I eat normally?", a: "Soft foods for the first week, then gradually return to normal. Avoid biting hard foods directly with the implant site for 6–8 weeks." },
      { q: "Why does the whole process take months?", a: "The implant must fuse with bone (osseointegration) before it can support a crown. Rushing this step is the #1 cause of implant failure." },
    ],
    relatedSlugs: ["how-much-do-veneers-cost", "dental-emergency-what-to-do"],
  },
  {
    slug: "does-insurance-cover-dental-india",
    title: "Does Health Insurance Cover Dental Treatment in India?",
    excerpt:
      "For most patients the honest answer is no \u2014 but four routes do pay, and it is worth knowing which applies to you before you book.",
    category: "Cost & Insurance",
    readMinutes: 7,
    publishedISO: "2026-06-03",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "\ud83d\udee1\ufe0f",
    keywords: [
      "does health insurance cover dental treatment india",
      "dental insurance india",
      "opd cover dental",
      "cashless dental treatment bengaluru",
    ],
    sections: [
      { type: "p", text: "This is the question we are asked most often, and patients are usually given a vague version of the answer. Here is the direct one: standard Indian health insurance does not cover routine dentistry. Cleanings, fillings, root canals, crowns and anything cosmetic are almost always paid out of pocket." },
      { type: "h2", text: "The four routes that do pay" },
      { type: "ul", items: [
        "Corporate or group OPD plans \u2014 the most common route. Many employers include an annual outpatient allowance of \u20b95,000\u2013\u20b925,000 that dental treatment can be claimed against.",
        "An OPD rider bought on top of a personal health policy \u2014 you must have opted in when buying; it is rarely included by default.",
        "Accident cover \u2014 where teeth are damaged in an accident, reconstruction is usually payable under the base health policy.",
        "Hospitalisation \u2014 procedures needing admission, such as jaw surgery or surgical extraction under general anaesthesia, can qualify as a cashless claim.",
      ] },
      { type: "h2", text: "What this means in practice" },
      { type: "p", text: "If you hold only a standard individual or family floater policy with no OPD rider, assume you are paying for dental treatment yourself. That is not a reason to delay care \u2014 it is a reason to get a written estimate first, which we give every patient before treatment starts." },
      { type: "h2", text: "Government schemes" },
      { type: "p", text: "ESI covers dental treatment for insured workers at ESI facilities, and CGHS covers central government employees and pensioners at empanelled providers. Ayushman Bharat PM-JAY covers dental procedures only where they form part of a covered hospitalisation package, not routine care." },
      { type: "h2", text: "The practical alternative: EMI" },
      { type: "p", text: "For treatment above \u20b910,000 \u2014 implants, aligners, full-mouth rehabilitation \u2014 no-cost EMI over three, six or nine months on a debit or credit card is what most of our patients actually use. It spreads the cost without adding interest." },
      { type: "h2", text: "Let us check for you" },
      { type: "p", text: "Send us your policy details before you visit and we will tell you exactly what applies to your case, free and with no obligation. It takes us a working day." },
    ],
    faqs: [
      { q: "Is dental treatment covered under health insurance in India?", a: "Routine dental treatment is not covered by standard health insurance. Cover comes through a corporate or group OPD plan, an OPD rider, accident cover, or a procedure that requires hospitalisation." },
      { q: "Can I claim a root canal on insurance?", a: "Only if you hold an OPD plan or rider that includes dental. A root canal on its own does not qualify under a standard hospitalisation policy." },
      { q: "Do you offer cashless treatment?", a: "For procedures requiring admission we can help you pursue a cashless claim with your insurer. Routine outpatient treatment is settled directly, and we offer no-cost EMI." },
    ],
    relatedSlugs: ["low-cost-dental-care-bengaluru", "how-much-do-veneers-cost"],
  },
  {
    slug: "dental-emergency-what-to-do",
    title: "Dental Emergencies: What to Do in the First Hour",
    excerpt: "Knocked-out tooth, abscess, broken crown, severe pain — exactly what to do before you reach the dentist.",
    category: "Emergencies",
    readMinutes: 4,
    publishedISO: "2026-04-30",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🚨",
    keywords: ["dental emergency", "knocked out tooth", "emergency dentist san francisco"],
    sections: [
      { type: "p", text: "If you're in pain right now, call us at " + NAP.phoneDisplay + ". For after-hours emergencies, go to the nearest ER if you have facial swelling spreading to your eye or neck, or difficulty breathing." },
      { type: "h2", text: "Knocked-out adult tooth" },
      { type: "p", text: "You have about 60 minutes to save it. Pick the tooth up by the crown (never the root), gently rinse with milk or saline (not water), and try to slip it back into the socket. If that's not possible, store it in milk and come in immediately." },
      { type: "h2", text: "Broken or cracked tooth" },
      { type: "ul", items: ["Save any fragments in milk or saline.", "Rinse your mouth with warm salt water.", "Cold compress on the cheek to reduce swelling.", "Take ibuprofen for pain. Avoid biting on that side."] },
      { type: "h2", text: "Severe toothache or abscess" },
      { type: "p", text: "A visible bump on the gum, facial swelling, or fever means infection. This is urgent — antibiotics alone won't fix it. We can usually see emergency patients the same day." },
      { type: "h2", text: "Lost filling or crown" },
      { type: "p", text: "Not a true emergency, but get in within a few days. You can temporarily cover the exposed tooth with dental cement from a drugstore." },
    ],
    faqs: [
      { q: "Will the ER treat a dental emergency?", a: "ERs can give pain meds and antibiotics but rarely treat the underlying dental problem. You'll still need a dentist for the actual fix." },
      { q: "Can a knocked-out tooth be saved?", a: "Often yes — if it's reimplanted within 30–60 minutes and stored in milk during transport. Past 2 hours, the success rate drops sharply." },
      { q: "How much does emergency dental cost?", a: "Our emergency exam is ₹500 (waived if you proceed with treatment). Treatment cost depends on what's needed — we always give you the price before starting." },
    ],
    relatedSlugs: ["dental-implant-recovery", "how-often-cleanings"],
  },
  {
    slug: "how-often-cleanings",
    title: "How Often Do You Really Need a Dental Cleaning?",
    excerpt: "The 'every 6 months' rule isn't for everyone. Here's how to know what's right for your mouth.",
    category: "Prevention",
    readMinutes: 5,
    publishedISO: "2026-05-18",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🪥",
    keywords: ["dental cleaning frequency", "how often dentist", "preventive dentistry"],
    sections: [
      { type: "p", text: "The famous 'every 6 months' recommendation comes from a 1950s toothpaste ad — not from research. The right interval depends entirely on your individual risk profile." },
      { type: "h2", text: "Every 3 months" },
      { type: "p", text: "If you have a history of gum disease (periodontitis), heavy tartar buildup, diabetes, or are a smoker. More frequent cleanings prevent disease from progressing." },
      { type: "h2", text: "Every 6 months" },
      { type: "p", text: "The default for most adults with healthy gums and average risk. This catches new cavities early and keeps tartar manageable." },
      { type: "h2", text: "Every 9–12 months" },
      { type: "p", text: "If you have excellent oral hygiene, no history of cavities or gum disease, and low-risk habits — some adults genuinely only need yearly cleanings. We'll tell you honestly when that's the case." },
      { type: "h2", text: "What a cleaning actually includes" },
      { type: "ul", items: ["Ultrasonic scaling to remove hard tartar.", "Hand instrumentation along the gumline.", "Polish to remove surface stains.", "Fluoride treatment (optional but recommended).", "Oral cancer screening.", "Bite-wing X-rays once a year for most adults."] },
    ],
    faqs: [
      { q: "Are dental cleanings covered by insurance?", a: "Yes — almost every dental plan covers two cleanings per year at 100% with no co-payment. It's the single best use of your insurance benefit." },
      { q: "Do I need a cleaning if my teeth feel fine?", a: "Yes. Gum disease and early cavities are painless. By the time something hurts, treatment is usually much more expensive." },
      { q: "Can I just clean my teeth at home?", a: "Excellent home care prevents 80% of dental problems. But tartar (calcified plaque) can only be removed with professional instruments." },
    ],
    relatedSlugs: ["dental-emergency-what-to-do", "teeth-whitening-safe"],
  },
  {
    slug: "low-cost-dental-care-bengaluru",
    title: "Low-Cost Dental Care in Bengaluru: What Your Options Actually Are",
    excerpt:
      "Government hospitals, dental college clinics, camps and EMI \u2014 an honest guide to getting treated when the quoted price is out of reach.",
    category: "Cost & Insurance",
    readMinutes: 8,
    publishedISO: "2026-06-01",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "\ud83e\ude7a",
    keywords: [
      "low cost dental treatment bengaluru",
      "free dental checkup bangalore",
      "government dental hospital bangalore",
      "affordable dentist rt nagar",
    ],
    sections: [
      { type: "p", text: "Cost stops more people from getting dental treatment than fear does. If a quote is beyond what you can pay right now, you still have real options \u2014 and leaving an infection untreated is by far the most expensive of them." },
      { type: "h2", text: "Government dental hospitals" },
      { type: "p", text: "Government dental colleges and hospitals in Bengaluru treat patients at a fraction of private fees, and the clinical standard for routine work is sound. Expect long waiting times and several visits, and go early in the day." },
      { type: "h2", text: "Dental college clinics" },
      { type: "p", text: "Treatment carried out by final-year students and postgraduates under faculty supervision costs far less than private care. Cases are selected for teaching value and appointments run long \u2014 but supervision means the work is checked." },
      { type: "h2", text: "ESI and CGHS" },
      { type: "ul", items: [
        "ESI \u2014 insured workers and their dependants can be treated at ESI dispensaries and hospitals.",
        "CGHS \u2014 central government employees and pensioners are covered at wellness centres and empanelled private clinics.",
        "Ayushman Bharat PM-JAY \u2014 covers dental work only as part of a covered hospitalisation package, not routine care.",
      ] },
      { type: "h2", text: "Camps and screening drives" },
      { type: "p", text: "Free screening camps are useful for finding out what is wrong. They rarely include treatment, so treat a camp as a diagnosis rather than a solution, and take the findings to whoever will actually treat you." },
      { type: "h2", text: "What we do at Shine Ark" },
      { type: "ul", items: [
        "A written, itemised estimate before any treatment begins, so nothing is a surprise.",
        "Staged treatment \u2014 we sequence work so the urgent problem is handled first and the rest can wait until you are ready.",
        "No-cost EMI over three, six or nine months on treatment above \u20b910,000.",
        "A clear answer on what is clinically necessary now, and what is genuinely optional.",
      ] },
      { type: "quote", text: "The cheapest dentistry is the treatment you get before the tooth needs saving.", cite: "Dr. Allan Jebaseeli" },
    ],
    faqs: [
      { q: "Where can I get free dental treatment in Bengaluru?", a: "Government dental hospitals and dental college clinics offer treatment at very low or no cost. ESI and CGHS cover eligible workers and government employees. Free camps generally offer screening rather than treatment." },
      { q: "Is treatment at a dental college safe?", a: "Yes, for routine work. Students and postgraduates are supervised by faculty. The trade-off is time \u2014 expect longer appointments and more visits." },
      { q: "What if I cannot afford treatment right now?", a: "Tell us. We will say honestly what is urgent and what can wait, treat the urgent part first, and spread the cost over no-cost EMI if that helps." },
    ],
    relatedSlugs: ["does-insurance-cover-dental-india", "how-often-cleanings"],
  },
];

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string) {
  const post = getPostBySlug(slug);
  if (!post) return [];
  return post.relatedSlugs.map(getPostBySlug).filter(Boolean) as BlogPost[];
}