# Assignment 9 — Live categories

After preparing the backend through Assignment 8, copy the root `.env.example` to `.env`. Set `EXPO_PUBLIC_SUPABASE_URL` to your project URL and `EXPO_PUBLIC_SUPABASE_KEY` to its publishable key. Restart Expo after changes. Local values stay in the ignored file.

Home loads category fields on mount and stores normalized string IDs. Its loading, unavailable and empty states are separate. To verify a live change, edit a category's name or image in the development database and reload the app. To exercise empty and error states, use a controlled empty response and a failed request, respectively.

At this checkpoint the detail screen looks up the selected category by its actual database ID. Products still come from the Assignment 5 array and are matched by the five original category names. New or renamed category names can display the empty product state until the product migration in Assignment 10.

## Evidence

The local Supabase Expo web check covered a live category rename after reload, the matched category route, the controlled empty response, a blocked request, and search preview and Clear.

[Overview](home.png) · [Verification](feature.png) · [Demo](demo.webm)
