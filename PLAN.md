# ODANS Studio — New Website Plan

## 1. What the business is (from the current odans.hk)

ODANS Studio (Levitation Limited) **rents rooms by the hour** in Causeway Bay for dance, yoga,
rehearsals and private events. It is a rental studio first, not a class school.

| Room     | Size        | Location                           | Peak 1h / 1.5h | Off-peak 1h / 1.5h |
|----------|-------------|------------------------------------|----------------|--------------------|
| Studio X | 1,250 sq ft | 4/F, Kin Tak Fung Comm. Bldg (new) | HK$500 / 750   | HK$450 / 675       |
| Studio A | 750 sq ft   | Unit 1602–03, 16/F                 | HK$420 / 630   | HK$380 / 570       |
| Studio B | 480 sq ft   | Unit 1602–03, 16/F                 | HK$280 / 420   | HK$250 / 375       |

Address: 467–473 Hennessy Road, Causeway Bay · odanshk@gmail.com · +852 9249 0341
Social: facebook.com/odansstudiohk · instagram.com/odanshk

Current site pages: Home (promo banner, announcement, about, services/prices, contact form),
Floor Plan, Book Online (Wix Bookings calendar per room), Terms & Conditions (booking, rules,
general, privacy), an empty "Experiences" page, Wix member login and cart.

Key rules that the new booking flow must respect (from the T&C):
- Visa / Mastercard, charged in HKD. No refunds. Rescheduling needs 5 days' notice.
- T8 / black rainstorm: can reschedule within 30 days.
- Packages are tied to one length (1h or 1.5h) and one period (peak or off-peak), and they expire.
- Door passcode is sent after booking. Overtime of 10 min or more is charged as 30 min.

## 2. Problems to fix

| Problem | Fix in the new site |
|---|---|
| Payment runs through Wix | **Stripe Checkout**, hosted by Stripe (card details never touch our server). One-off payments for bookings and Stripe Subscriptions for membership. |
| EN dropdown overlaps "More" and the social icons | The EN / 中 toggle sits in the top-left corner of the logo row, away from the menu and icons. On mobile, a hamburger menu. |
| Floating "Contact Us" chat button | Removed. The Contact Us page in the menu is the one place to get in touch. |
| Promo banner at the top of Home | Moved to the **Membership & Perks** page. |

## 3. Sitemap

Header: logo, then one row: Home · Rooms & Rates · Book Online · T&C · About · Contact Us · Log In | basket · Instagram · Facebook

```
/              Home: hero ("Strive for a healthy lifestyle..."), Book now and See rooms & rates,
               Concept, Practise more for less (links to /membership), Visit us (zoomable Google Map)
/rooms         Rooms & Rates: the original Floor Plan layout (Studio X, A and B; photo, sq ft, Book Online)
/book          Book Online: pricing and peak hours, packages, service list (All / Peak / Non Peak), booking form
/terms         T&C: tab banner for Booking & Payment, Studio Rules, Terms & Conditions, Privacy Policy
/about         Teacher bios
/contact       Contact form, details and map
Log In         Pop-up window, the same as the original (Sign Up with a switch to Log In)
/cart          Basket (for packages)
/membership    Monthly plans, this month's perks, social-coupon promo (linked from Home, not in the menu)
/success, /cancel   Stripe return pages
```

Room sizes and prices appear only on /rooms and /book, never on Home.

Peak: Mon–Fri 5 p.m.–12 a.m., Sat–Sun 10 a.m.–6 p.m. Everything else (6 a.m.–12 a.m.) is non-peak.
The server works out the period from the chosen date and time. Online booking closes 9 hours ahead.

## 4. Content the owner edits (no code changes needed)

- `public/data/studios.json`: rooms and prices. The server also reads this file, so the price
  charged always matches the price shown.
- `public/data/teachers.json`: teacher bios.
- `public/data/perks.json`: membership plans and **this month's perks**. Update it monthly.

## 5. Stripe integration

- `POST /api/checkout/booking`: the server works out the price from `studios.json`
  (never trusting a price sent by the browser), creates a Checkout Session in HKD, and sends
  the browser to Stripe.
- `POST /api/checkout/subscription`: uses Stripe recurring Price IDs set in `.env`.
- `POST /api/stripe/webhook`: checks the signature and receives `checkout.session.completed`.
  TODO: save the booking and email the door passcode.
- Later: the Stripe Customer Portal, so members can manage or cancel their own subscription.

## 6. Still to decide or build (beyond the skeleton)

1. **Availability calendar.** Stripe takes payments but does not schedule. Options:
   (a) a simple database of booked slots, checked before checkout, or (b) a booking tool such as
   Cal.com or SimplyBook with Stripe connected. The current Wix Bookings does this today, so it
   must be replaced before going live.
2. Public holidays: should they be priced as peak? (Not stated on the current site.)
3. Membership plan names, prices and perks (placeholders are in place).
4. Teacher names, photos and bios (placeholders are in place).
5. Prepaid packages (for example, 10 × 1h off-peak) as a Stripe product, with credit tracking.
6. Member accounts behind Log In (for example Supabase Auth or Clerk); the contact form needs an email service.
7. Copy the photos and logo off Wix (right now they load from wixstatic.com) and paste in the full T&C text.
8. Hosting (for example Render, Railway or Vercel) and the domain switch from Wix.
