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

const AUTHOR = "Dr. Amir Sadeghi";
const CREDS = "DDS, San Francisco";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "invisalign-vs-braces",
    title: "Invisalign vs. Braces in 2026: Which Is Right for You?",
    excerpt:
      "A practical, no-fluff comparison of cost, treatment time, comfort, and results — written by a San Francisco dentist.",
    category: "Treatments",
    readMinutes: 7,
    publishedISO: "2026-01-14",
    updatedISO: "2026-05-02",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🦷",
    keywords: ["invisalign vs braces", "clear aligners", "orthodontics san francisco"],
    sections: [
      { type: "p", text: "Choosing between Invisalign and traditional braces is one of the most common questions we hear. Both work — but the right fit depends on the complexity of your case, your lifestyle, and your budget." },
      { type: "h2", text: "The short answer" },
      { type: "p", text: "For mild to moderate crowding, spacing, or mild bite issues in adults and teens — Invisalign is usually the better experience. For severe rotations, large bite corrections, or younger growing patients, fixed braces still have the edge." },
      { type: "h2", text: "Treatment time" },
      { type: "ul", items: ["Invisalign: typically 6–18 months for most adults.", "Braces: typically 18–30 months depending on complexity.", "Wearing aligners 22+ hours/day is essential — under-wearing is the #1 cause of delays."] },
      { type: "h2", text: "Comfort and lifestyle" },
      { type: "p", text: "Aligners are removable, so eating, brushing, and flossing stay normal. Most patients report soreness for the first 2–3 days of each new tray, then nothing. Braces involve no compliance worry but require dietary changes and more frequent visits." },
      { type: "h2", text: "Cost in San Francisco" },
      { type: "p", text: "In SF, Invisalign typically runs $4,500–$7,500 and braces $4,000–$7,000. Many insurance plans cover both equally as orthodontic benefits — usually a lifetime maximum of $1,500–$3,000." },
      { type: "h2", text: "Our recommendation" },
      { type: "p", text: "Start with a free consult. We'll take a 3D scan and show you exactly what your smile will look like at the end — before you commit." },
    ],
    faqs: [
      { q: "Does Invisalign work as well as braces?", a: "For mild to moderate cases — yes, the clinical outcomes are equivalent. For complex bite corrections, braces still have a small advantage." },
      { q: "How much do clear aligners cost without insurance?", a: "In San Francisco, expect $4,500–$7,500 for a full Invisalign case. We offer in-house monthly payment plans starting around $199/month." },
      { q: "Are aligners painful?", a: "Most patients feel pressure and mild soreness for 2–3 days when switching to a new tray, then it fades. It's much less intense than the soreness from braces tightening." },
    ],
    relatedSlugs: ["how-much-do-veneers-cost", "teeth-whitening-safe"],
  },
  {
    slug: "how-much-do-veneers-cost",
    title: "How Much Do Porcelain Veneers Cost in San Francisco?",
    excerpt: "Real 2026 pricing, what drives the cost up or down, and how to avoid the most common mistakes when shopping for veneers.",
    category: "Cost & Insurance",
    readMinutes: 6,
    publishedISO: "2026-02-08",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "✨",
    keywords: ["veneers cost san francisco", "porcelain veneers price", "cosmetic dentistry"],
    sections: [
      { type: "p", text: "Porcelain veneers in San Francisco range from $1,400 to $2,800 per tooth in 2026. Most smile makeovers involve 6–10 veneers, so the total typically falls between $11,000 and $25,000." },
      { type: "h2", text: "What drives the price" },
      { type: "ul", items: ["Material — premium feldspathic porcelain (most lifelike) costs more than pressed e.max.", "Lab — top boutique labs in California charge 2–3× what offshore labs charge, but the result is dramatically more natural.", "Dentist experience — cosmetic specialists with smile-design training charge a premium.", "Number of teeth — packages of 8+ usually come with a small per-unit discount."] },
      { type: "h2", text: "What to avoid" },
      { type: "p", text: "Be skeptical of $599/tooth offers. Either the lab is offshore, the prep is overly aggressive, or the porcelain is thin and prone to chipping within a few years." },
      { type: "h2", text: "Insurance and financing" },
      { type: "p", text: "Veneers are considered cosmetic, so dental insurance won't cover them. We offer 0% APR financing through CareCredit (12–24 months) and in-house plans for longer terms." },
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
    slug: "delta-dental-ppo-san-francisco",
    title: "A Patient's Guide to Delta Dental PPO in San Francisco (2026)",
    excerpt:
      "How to maximize your Delta Dental PPO annual benefits in San Francisco — in-network vs out-of-network savings, deductibles, and our free verification.",
    category: "Cost & Insurance",
    readMinutes: 7,
    publishedISO: "2026-06-03",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🛡️",
    keywords: [
      "delta dental find a dentist",
      "delta dental ppo san francisco",
      "delta dental dentist near me",
      "delta dental ppo coverage",
      "in network delta dental dentist",
    ],
    sections: [
      { type: "p", text: "Delta Dental PPO is the most common dental plan in the Bay Area. If you use it well, you can get two cleanings, exams, X-rays, and most of a filling or crown covered each year — often without paying a cent beyond your premium. Used poorly, you can leave $1,000+ of benefits on the table every December." },
      { type: "h2", text: "How a Delta Dental PPO actually works" },
      { type: "ul", items: [
        "Annual maximum: typically $1,500–$2,500 per person, per calendar year. Unused benefits do not roll over.",
        "Deductible: usually $50/year, waived on preventive care.",
        "Coverage tiers: 100% preventive (cleanings, exams, X-rays), 80% basic (fillings, simple extractions), 50% major (crowns, root canals, dentures).",
        "Orthodontic lifetime maximum: a separate $1,000–$2,000 bucket for Invisalign or braces — not affected by your annual max.",
      ] },
      { type: "h2", text: "In-network vs out-of-network — the real savings" },
      { type: "p", text: "Delta Dental PPO dentists agree to contracted fees that are usually 20–35% below the area's normal rates. Out-of-network dentists can balance-bill you for the difference. On a $1,495 crown, that's the difference between paying about $300 in-network and $700+ out-of-network — even though both visits 'use' the same 50% benefit." },
      { type: "h2", text: "How to find an in-network Delta Dental PPO dentist in San Francisco" },
      { type: "ul", items: [
        "Use Delta Dental's official 'Find a Dentist' tool and filter by PPO (not Premier, which is a different network).",
        "Call the office and confirm they're contracted with Delta Dental PPO specifically — many offices accept Delta but aren't in-network.",
        "Ask whether the dentist accepts assignment of benefits — meaning they bill Delta directly and you only pay your copay.",
      ] },
      { type: "h2", text: "How to maximize your annual benefits" },
      { type: "ul", items: [
        "Use both cleanings every year — they're 100% covered and reset on January 1.",
        "If you need major work, split it across two calendar years to use two annual maximums.",
        "Schedule end-of-year treatment in November/early December before benefits expire.",
        "If your employer offers an FSA, use it for the patient portion — that's effectively another 25–35% discount.",
      ] },
      { type: "h2", text: "Our free benefit verification" },
      { type: "p", text: "Send us a photo of your Delta Dental card and we'll run a full breakdown before your first visit: your remaining annual max, deductible status, percentage covered for each service, and a written estimate. No commitment, no charge." },
    ],
    faqs: [
      { q: "Is Shine Ark Dental in-network with Delta Dental PPO?", a: "Yes. We're a contracted in-network Delta Dental PPO provider in San Francisco, which means our fees match Delta's PPO schedule and you pay only your plan's copay." },
      { q: "How do I find a Delta Dental dentist near me?", a: "Use Delta Dental's 'Find a Dentist' tool and filter by the PPO network for your ZIP code. Always call the office to confirm they accept Delta Dental PPO specifically, not just Delta Premier." },
      { q: "What does Delta Dental PPO usually cover?", a: "Most plans cover preventive care at 100%, basic services (fillings, simple extractions) at 80%, and major services (crowns, root canals, dentures) at 50%, up to an annual maximum of $1,500–$2,500." },
      { q: "Does Delta Dental PPO cover Invisalign?", a: "Many plans include a separate orthodontic lifetime maximum of $1,000–$2,000 that applies to Invisalign and braces for both adults and children. We verify ortho benefits as part of every free check." },
      { q: "Do unused Delta Dental benefits roll over?", a: "No. Annual benefits reset every January 1 and unused amounts are lost. If you're due for major treatment, schedule before year-end to avoid leaving benefits on the table." },
    ],
    relatedSlugs: ["medi-cal-dental-san-francisco", "how-much-do-veneers-cost"],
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
      { q: "How much does emergency dental cost?", a: "Our emergency exam is $89 (waived if you proceed with treatment). Treatment cost depends on what's needed — we always give you the price before starting." },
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
      { q: "Are dental cleanings covered by insurance?", a: "Yes — almost every dental plan covers two cleanings per year at 100% with no deductible. It's the single best use of your insurance benefit." },
      { q: "Do I need a cleaning if my teeth feel fine?", a: "Yes. Gum disease and early cavities are painless. By the time something hurts, treatment is usually much more expensive." },
      { q: "Can I just clean my teeth at home?", a: "Excellent home care prevents 80% of dental problems. But tartar (calcified plaque) can only be removed with professional instruments." },
    ],
    relatedSlugs: ["dental-emergency-what-to-do", "teeth-whitening-safe"],
  },
  {
    slug: "medi-cal-dental-san-francisco",
    title: "Medi-Cal Dental in San Francisco: A Patient's Guide for 2026",
    excerpt:
      "What Medi-Cal Dental (Denti-Cal) actually covers in San Francisco, how to verify eligibility, and what to expect at your visit.",
    category: "Cost & Insurance",
    readMinutes: 8,
    publishedISO: "2026-06-01",
    author: AUTHOR,
    authorCredentials: CREDS,
    heroEmoji: "🩺",
    keywords: [
      "medi-cal dental san francisco",
      "dentist that accept medi-cal near me",
      "medical dentist near me",
      "denti-cal san francisco",
      "medi-cal dentist",
    ],
    sections: [
      { type: "p", text: "Medi-Cal Dental — historically called Denti-Cal — is California's state dental benefit for adults and children enrolled in Medi-Cal. As of 2026, adult coverage is broader than most people realize, including exams, cleanings, fillings, extractions, root canals on front and back teeth, crowns, and dentures." },
      { type: "h2", text: "What Medi-Cal Dental covers in San Francisco" },
      { type: "ul", items: [
        "Comprehensive exams and X-rays (typically once every 12 months).",
        "Two cleanings per year for most adults; more frequent for periodontal patients.",
        "Fillings on front and back teeth.",
        "Root canal therapy on anterior, premolar and molar teeth.",
        "Prefabricated and laboratory-processed crowns.",
        "Full and partial dentures, plus relines and repairs.",
        "Extractions and basic oral surgery.",
        "Emergency services for pain, infection or trauma.",
      ] },
      { type: "h2", text: "What's not covered" },
      { type: "p", text: "Cosmetic procedures such as whitening, veneers and elective Invisalign are not covered. Implants are covered only in narrow medically necessary cases. Most orthodontics is limited to children with severe, handicapping malocclusion (typically scored against the HLD Index)." },
      { type: "h2", text: "How to verify your eligibility" },
      { type: "ul", items: [
        "Call the Medi-Cal Dental member line at 1-800-322-6384 to confirm active coverage.",
        "Have your Benefits Identification Card (BIC) ready when you call.",
        "Ask the office to run a real-time eligibility check before your visit — we do this for free.",
        "If you're in a Medi-Cal managed care plan (e.g., Anthem Blue Cross, Health Net), confirm your dental benefits are fee-for-service Medi-Cal Dental and not a separate dental HMO.",
      ] },
      { type: "h2", text: "Finding a dentist that accepts Medi-Cal near you" },
      { type: "p", text: "Not every San Francisco practice is enrolled with Medi-Cal Dental, and many that are have long waitlists. Confirm enrollment when you book. The state's Smile, California provider search lists active offices by ZIP code." },
      { type: "h2", text: "What to expect at your first visit" },
      { type: "p", text: "Bring your BIC card, a photo ID, and a list of medications. Your first visit is usually a comprehensive exam, X-rays, and a written treatment plan that itemizes what Medi-Cal will and won't cover. Anything not covered is offered at our standard fee, with optional 0% in-house payment plans." },
      { type: "h2", text: "If your Medi-Cal coverage was paused or lapsed" },
      { type: "p", text: "California resumed annual Medi-Cal renewals in 2023. If you missed a renewal, you can usually reinstate coverage within 90 days without a new application. Check your status at BenefitsCal.com before assuming you've lost benefits." },
    ],
    faqs: [
      { q: "Does Medi-Cal cover dental for adults in San Francisco?", a: "Yes. As of 2026 Medi-Cal Dental covers exams, cleanings, fillings, root canals (including back teeth), crowns, dentures, extractions and emergency care for adults — at no cost to the patient when seen by an enrolled provider." },
      { q: "Is Denti-Cal the same as Medi-Cal Dental?", a: "Yes. Denti-Cal is the older name for the program. The benefit, member line and provider network are the same — it's been rebranded as Medi-Cal Dental and Smile, California." },
      { q: "Do I need a referral to see a Medi-Cal dentist?", a: "No referral is needed for general dentistry. Specialty care (oral surgery, endodontics, prosthodontics) may require a treatment authorization request (TAR), which the dental office submits on your behalf." },
      { q: "How do I find a dentist that accepts Medi-Cal near me?", a: "Use the Smile, California provider search by ZIP code, or call any San Francisco office directly to confirm they are an enrolled Medi-Cal Dental provider with open availability." },
      { q: "Does Medi-Cal cover Invisalign or braces?", a: "Cosmetic orthodontics is not covered. Braces are only covered for children with severe handicapping malocclusion that meets the state's HLD Index criteria, prior-authorized through a TAR." },
    ],
    relatedSlugs: ["how-much-do-veneers-cost", "dental-emergency-what-to-do"],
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