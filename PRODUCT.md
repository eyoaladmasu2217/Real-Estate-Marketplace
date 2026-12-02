# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Confirmed by the product owner:

- **Diaspora buyers** evaluating Addis Ababa property from abroad, often without visiting in person.
- **Local buyers** purchasing or renting in Addis Ababa.
- **Real estate agents and lawyers** who are listed so buyers can contact them for viewings, representation, and transaction help.

Supporting audience (inferred from the repository): renters/relocators and investors comparing developers, neighbourhoods, and payment routes.

## Product Purpose

Betach is a real estate marketplace for Addis Ababa that lets buyers discover, evaluate, and act on property in one place: browse listings from major developers, inspect an exact unit in 3D, understand the neighbourhood and utility reality, compare payment plans, and connect with an agent or an independent lawyer. Success means a buyer can move from “interesting listing” to an informed, trustworthy next step without needing a physical visit or inside knowledge.

## Positioning

*(Inferred from the current implementation; confirm before treating as fixed.)* The differentiator is the combination of:

- an **exact-unit 3D view** (room-by-room, furniture/room selection, building floor position) instead of photo-only listings;
- **disclosed operating reality** — water/power reliability, road distance, traffic, transport, and amenities;
- **professional connection built in** — verified agents and independent property lawyers beside each listing, with plain-language Ethiopian legal guidance;
- **transparent payment planning** across cash, transfer, installment, and mortgage routes.

A photo marketplace could copy any one of these, but not the whole “inspect remotely, then get legal + professional support” path.

## Operating Context

- Market: Addis Ababa, Ethiopia; prices in ETB; English-first copy.
- Ill/remote buyers research online and need confidence in unit specifics, developer credibility, legal process, and payment structure before committing.
- Users may compare multiple developers (e.g. Sunshine, Gift, Noah, Flintstone, Ayat, Ovid, Sante, Ekti) across areas (e.g. Bole, Old Airport, CMC, Ayat, Summit, Sarbet, Gerji, Lebu).
- Contact and favoriting happen on the web; there is no in-person onboarding assumed.

## Capabilities and Constraints

*(Inferred from the repository unless stated.)*

- Browse/search listings with filters (status, area, developer, price), sorting, and a map view.
- Listing detail with media tabs, 3D apartment tour, payment calculator, utility/neighbourhood intelligence, legal guidance, and similar listings.
- Surroundings estimates shown beside the 3D tour: traffic pattern and peak delay, distance/walk to the main road, nearest transport terminals, and on-site plus nearby public parking.
- Agent, lawyer, and developer directories with contact flows via a shared contact modal.
- Legal hub: guides, contract types, document checklist, and FAQs, with “not legal advice” disclaimers.
- Saved/favorites list persisted in browser `localStorage`.
- Front-end only: no backend, authentication, or real inquiry pipeline; contact forms are demo interactions.
- Stack is fixed as a Vite + React + Tailwind web app (no native apps).

## Brand Commitments

- Product name **Betach**; Addis Ababa focus; English-first with ETB pricing. *(Name confirmed via project/package naming; treat as binding.)*
- The product owner explicitly wants the interface to feel clean, premium, interactive and easy to use, taking inspiration from Zillow, and to avoid an “AI-generated” look in palette and typography. The existing 3D unit experience (furniture toggle, floor position) must be preserved.

## Evidence on Hand

- **Illustrative demo data only** *(inferred)*: listings, developers, agents, lawyers, neighbourhood stats, and legal content are modelled on real Addis names but are not verified live data. Future work must not present them as real listings, endorsements, or legal advice.
- No real testimonials, customer logos, benchmark metrics, or press assets exist. Do not fabricate them.
- Legal content is general guidance, not legal advice.

## Product Principles

1. **Remote confidence over decoration.** Every screen should reduce the risk of buying without seeing the unit in person.
2. **Show the whole decision.** Pair desirability (unit, area, visuals) with the unglamorous facts (utilities, legal steps, payment terms).
3. **Make the next human step obvious.** Listings should route clearly to the right agent or lawyer.
4. **Never imply certainty we do not have.** Distinguish demo data from verified facts; keep legal disclaimers intact.
5. **Addis-specific, not generic.** Use real areas, developers, and ETB context rather than a generic global template.
