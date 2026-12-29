# Rural Childcare Finder

Practical tool to help parents find and book limited childcare slots in rural America.

## The Market Opportunity

- Rural childcare deserts: ~70% of families in remote rural areas live in deserts. Average 32% of children needing care can't access it.
- Higher in many Southern and Midwestern counties. Head Start helps but gaps remain large.
- Parents lose work hours (thousands per household in some states). High demand, very low supply of licensed providers.
- Opportunity for both in-home caregivers and small centers that are digitally invisible.

## What This Solves

Simple search + booking/waitlist for:
- In-home daycare providers
- Small licensed centers
- Backup care

Parents filter by zip, age, hours. Providers list openings and rates. Basic messaging.

**Profit model**: $29-99/mo per provider for featured listing + booking tools. Or freemium with paid boosts. In a single rural county with 50-100 families, this can generate solid recurring revenue because alternatives are phone trees or Facebook.

## Architecture

Next.js + Tailwind. Supabase for data. Docker. Keep forms simple, mobile-first. Reusable for other local matching.

## Action Plan

1. Pick a rural county with known childcare shortages (use CAP or state reports).
2. Deploy a branded version (e.g., [county]childcare.com).
3. Manually onboard 5-10 existing providers (offer free for 60 days).
4. Promote via local schools, parent Facebook groups, pediatricians.
5. Charge once value is clear (waitlist fills, bookings happen).
6. Expand radius or clone to next county.

Real problem solved: Parents driving 30+ minutes or quitting jobs. Providers under-booked because hard to find.

MIT License.
