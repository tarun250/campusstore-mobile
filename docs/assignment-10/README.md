# Assignment 10 — Live products

Open each category from Home and compare the shown count to the result of the SQL count query. Lecture Kit has five seeded products. Its last card must match the width of the previous cards, and the blank cell contributes no row to the total. Dorm Corner is a valid category with no products. On web, open `/category/999999` for an unknown numeric ID or `/category/nope` for malformed input.

Reopen a category after inserting a product or editing one of its fields in the development database. Confirm the source code stays the same. Stop or block API reads to verify the request-error path, and remove local configuration to check the setup message. Test Back, Home search preview and Clear, and the Explore tab. On a native build, tap ADD on two products and check that each alert names the selected product.

The catalogue uses HTTPS images from Supabase rows. If an image host is unavailable, the card background, name, quantity and price remain visible. The seed URLs use temporary raster placeholders.

## Evidence

The local Supabase Expo web check covered a product insert and price edit after reopening a category, the odd-width row, loading and blocked requests, the empty category, invalid IDs, Back, Explore, and Home search.

The hosted Expo web check at 320 pixels wide also passed all five category routes, exact product counts, the manual Table Editor row, server-side category filters and the unknown numeric ID.

[Overview](home.png) · [Verification](feature.png) · [Demo](demo.webm)
