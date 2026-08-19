## Goal
Rebuild `/emergency-dentist` page with the new triage-focused content, symptom severity grid, a biological diagnosis guide, an ER-bypass warning, and a pricing section.

## Content structure

1. **Hero** — "Emergency dental care, same-day relief."
   - Subhead: broken tooth / lost crown / throbbing pain copy
   - Triage call CTA: **(415) 555-0199** (new triage number, displayed alongside main clinic number)
   - Note: "Triage open from 8:00 AM daily"

2. **Step 1 — Symptom Severity Grid** (5 cards)
   - High Severity (red badge 🚨): Severe Throbbing Toothache, Knocked-Out Adult Tooth, Localized Swelling or Abscess
   - Moderate (amber badge ⚠️): Severely Cracked/Broken Tooth, Lost Crown or Filling
   - Each card clickable/expandable; first card opens the diagnosis guide below

3. **Step 2 — Biological Diagnosis Guide** (Severe Throbbing Toothache)
   - Explanation paragraph (root nerve infection / abscess)
   - 4 numbered steps (salt water rinse, ibuprofen, no aspirin on gums, cold ice pack)
   - Inline pricing chip: "Emergency Exam + X-Ray: $120"
   - CTA: "Request Urgent Slot" → `/contact`

4. **Pricing Section** (new)
   - Triage Exam + Targeted X-Ray — $120
   - Extraction (simple) — from $220
   - Temporary Filling — from $145
   - Crown Re-cement — from $130
   - Root Canal (start / pain relief) — from $385
   - Abscess Drainage — from $190
   - Note: "Final treatment quoted at the visit before we proceed. Most PPO insurance accepted."

5. **ER Bypass Warning Callout**
   - Distinct alert-styled block
   - Symptoms: facial swelling into jaw/neck, fever >101.5°F, trouble breathing/swallowing
   - Direction: go to SF General Hospital or nearest ER for IV antibiotics

6. **Keep existing**: "How it works" 3-step section, "What we treat" list, FAQ, footer.

## Technical notes
- Edit only `src/routes/emergency-dentist.tsx`.
- Add new triage phone constant locally in the route (does not modify `site-config.ts` since it's a separate triage line).
- Use existing design tokens (primary amber, card, border, destructive for high severity).
- Symptom grid: responsive grid (1/2/3 cols). Severity badge via color token (`destructive` for high, `primary` for moderate).
- Pricing rendered as a clean table-style list inside a `rounded-3xl` card, consistent with site styling.
- ER warning: bordered callout using `destructive/10` background tint + `AlertTriangle` icon.
- Update `head()` meta description to reflect triage/pricing focus.
- Update FAQ pricing answer ($149 → $120) to match new pricing.
