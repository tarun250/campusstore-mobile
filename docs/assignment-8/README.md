# Assignment 8 — Read-only Data API

Enable the Data API and expose the `public` schema in your development project's API settings. Inspect the existing table grants and policies with [check-permissions.sql](../../database/check-permissions.sql), then apply [permissions.sql](../../database/permissions.sql) and rerun the checks. Each client role should have SELECT on both tables, and INSERT, UPDATE and DELETE should all be false.

API exposure controls which schema the Data API can address. Table grants determine which operations a role may run. RLS policies select the rows visible to a permitted operation. Both client roles have intentionally public, read-only catalogue access. A publishable key identifies the client and is safe for an Expo bundle under these grants. Project secrets and service-role credentials can bypass RLS and stay on trusted servers. The database password bypasses the client API entirely. [Supabase API key guide](https://supabase.com/docs/guides/getting-started/api-keys)

Import the [Postman collection](../../database/campusstore.postman_collection.json), set local `project_url` and `publishable_key` variables, and run the requests in order. The requests find generated IDs, test price filtering, attempt to reapply the same price as a guest, and compare the final value to the baseline. Keep variable values out of exports.

## Evidence

PostgreSQL privilege checks passed on the local stack. Newman ran the Postman collection against the hosted project, where the guest PATCH returned HTTP 401 with code 42501. [Hosted API results](api-results.json) · [Local SQL privilege results](permissions-results.txt)

[Overview](overview.png) · [Verification](verification.png) · [Demo](demo.webm)
