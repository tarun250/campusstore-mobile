# Assignment 6 — Relational schema

Run [schema.sql](../../database/schema.sql) once in the SQL Editor, then [check-schema.sql](../../database/check-schema.sql) as the database owner. Inspect the two tables in Table Editor and confirm the Data API is enabled with the public schema exposed. The schema starts with RLS and no catalogue privileges for either client role.

A category can have zero or more products. A product belongs to exactly one category through the required `products.category_id → category.id` foreign key. Deleting a category referenced by a product is restricted. The mobile app continues to use its Assignment 5 catalogue here.

## Evidence

PostgreSQL checks were run on the local Supabase development stack. The hosted SQL Editor also returned both tables with RLS enabled. [Recorded schema checks](schema-results.txt)

[Overview](overview.png) · [Verification](verification.png) · [Demo](demo.webm)
