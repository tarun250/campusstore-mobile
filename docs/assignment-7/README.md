# Assignment 7 — Seed and query workshop

Run [seed.sql](../../database/seed.sql) after the schema. It looks up category IDs by name and skips existing category and product names when replayed. The images are temporary raster placeholders served over HTTPS.

Run [queries.sql](../../database/queries.sql) in SQL Editor. The unchanged seed has five categories and 15 products. Lecture Kit has 5, Study Breaks has 4, Desk Gear and Bottle Bar have 3 each, and Dorm Corner has 0. The partial query matches Grid Notebook. The below-₹100 query returns seven items. The targeted update returns one Grid Notebook row and the following SELECT verifies its image.

For a manual Table Editor example, insert a `Desk Cable Ties` product using the actual Desk Gear ID, quantity `Pack of 6`, price `59` and image `https://placehold.co/360x208/EDE2F2/173C32/png?text=Desk%20Cable%20Ties`. This row is separate from the batch seed. The category count becomes four.

## Evidence

Desk Cable Ties was added via Table Editor to the hosted project and verified through the API. [Hosted counts, prices and manual row](catalogue-results.json)

[Overview](overview.png) · [Verification](verification.png) · [Demo](demo.webm)
