# CampusStore

Browse everyday essentials for North Quad students using Expo, Expo Router, and React Native.

## Course repository and registration

Register [tarun250/campusstore-mobile](https://github.com/tarun250/campusstore-mobile) once for the React Native course. [Course registration form](https://forms.gle/fY6VvV72VvKGGLJW8)

Keep current and future assignments in this repository. Push each assignment to `main` and its milestone tag before the course deadline. The repository is private, so the instructional and evaluation team will need GitHub access for periodic review.

## Assignment submissions

| Milestone | Implementation | Screenshots | Demo |
| --- | --- | --- | --- |
| [assignment-1](https://github.com/tarun250/campusstore-mobile/tree/assignment-1) | Adds the static Home screen with a safe area, header, search field, and scrolling category introduction. | [Home](docs/assignment-1/home.png) · [Feature](docs/assignment-1/feature.png) | [Video](docs/assignment-1/demo.webm) |
| [assignment-2](https://github.com/tarun250/campusstore-mobile/tree/assignment-2) | Adds controlled search, clear and preview, plus typed category cards that open selection alerts. | [Home](docs/assignment-2/home.png) · [Feature](docs/assignment-2/feature.png) | [Video](docs/assignment-2/demo.webm) |
| [assignment-3](https://github.com/tarun250/campusstore-mobile/tree/assignment-3) | Adds Home and Explore tabs, dynamic category navigation, and an unknown-ID message. | [Home](docs/assignment-3/home.png) · [Feature](docs/assignment-3/feature.png) | [Video](docs/assignment-3/demo.webm) |
| [assignment-4](https://github.com/tarun250/campusstore-mobile/tree/assignment-4) | Adds eight typed products, category filtering, reusable cards, and a product-specific cart placeholder alert. | [Home](docs/assignment-4/home.png) · [Feature](docs/assignment-4/feature.png) | [Video](docs/assignment-4/demo.webm) |
| [assignment-5](https://github.com/tarun250/campusstore-mobile/tree/assignment-5) | Moves the catalog to a two-column FlatList and adds an empty state for Dorm Corner, the first category awaiting stock. | [Home](docs/assignment-5/home.png) · [Feature](docs/assignment-5/feature.png) | [Video](docs/assignment-5/demo.webm) |
| [assignment-6](https://github.com/tarun250/campusstore-mobile/tree/assignment-6) | Relational schema and constraint checks. [Notes](docs/assignment-6/README.md) | [Overview](docs/assignment-6/overview.png) · [Verification](docs/assignment-6/verification.png) | [Video](docs/assignment-6/demo.webm) |
| [assignment-7](https://github.com/tarun250/campusstore-mobile/tree/assignment-7) | Campus catalogue seed and SQL exercises. [Notes](docs/assignment-7/README.md) | [Overview](docs/assignment-7/overview.png) · [Verification](docs/assignment-7/verification.png) | [Video](docs/assignment-7/demo.webm) |
| [assignment-8](https://github.com/tarun250/campusstore-mobile/tree/assignment-8) | Read-only permissions, RLS policies and Postman checks. [Notes](docs/assignment-8/README.md) | [Overview](docs/assignment-8/overview.png) · [Verification](docs/assignment-8/verification.png) | [Video](docs/assignment-8/demo.webm) |
| [assignment-9](https://github.com/tarun250/campusstore-mobile/tree/assignment-9) | Expo integration and live Home categories. [Notes](docs/assignment-9/README.md) | [Overview](docs/assignment-9/home.png) · [Verification](docs/assignment-9/feature.png) | [Video](docs/assignment-9/demo.webm) |
| [assignment-10](https://github.com/tarun250/campusstore-mobile/tree/assignment-10) | Live category products and a two-column FlatList. [Notes](docs/assignment-10/README.md) | [Overview](docs/assignment-10/home.png) · [Verification](docs/assignment-10/feature.png) | [Video](docs/assignment-10/demo.webm) |

The mobile screenshots and silent demos use the Expo web preview at a phone-sized viewport. React Native alerts need an Android or iOS run to display.

## Final app preview

| Home | Lecture Kit |
| --- | --- |
| ![CampusStore Home with the category grid](docs/assignment-10/home.png) | ![Lecture Kit with a two-column product grid](docs/assignment-10/feature.png) |

## Run locally

Install Node.js 22.14 or later and run:

```sh
npm ci
npm start
```

Open on an Android or iOS device with an SDK 54-compatible Expo Go installation or an emulator or simulator. Use `npm run web` for a browser preview and `npm run typecheck` for TypeScript validation.

## Navigation

Home and Explore sit in a tab navigator inside the root Stack. A Home category card pushes `/category/[id]` onto the Stack. Back returns to Home. The detail screen uses the same route for every category, including unknown IDs.

## Source tree

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   └── category/
│       └── [id].tsx
├── components/
│   ├── CategoryCard.tsx
│   └── ProductCard.tsx
└── types/
    ├── category.ts
    └── product.ts
utils/supabase.ts
database/
docs/assignment-1/ through docs/assignment-10/
```

## TypeScript models

| Model | Fields |
| --- | --- |
| Category | `id: string`, `name: string`, `image: string` |
| Product | `id: string`, `categoryId: string`, `name: string`, `price: number`, `quantity: string`, `image: string` |

`Product.categoryId` points to `Category.id`. The images map resolves image keys to bundled assets. ProductCard takes an `onAdd: (product: Product) => void` callback.

## Test scenarios

- Type `notebooks` on Home and look for the trimmed search preview. Enter spaces and confirm the preview disappears. Tap Clear and confirm it resets the field.
- Open Lecture Kit, Study Breaks, Desk Gear, and Bottle Bar. Each should show only products from the selected category, with two cards per full row.
- On Android or iOS, tap **ADD** on Grid Notebook and then Gel Pen Set. Each alert should name the selected item and say that the cart is coming soon.
- Open Dorm Corner and confirm that **No products yet** appears with a zero count. Open `campusstore://category/999` in a build registered for that scheme, or `/category/999` in the browser preview, to see **Category not found**.
- Use Back from a category opened on Home. Switch to Explore, then back to Home.

## Week 3 — Live catalogue setup

1. Create a student-owned Supabase development project. Enable the Data API and expose the `public` schema. Leave automatic table grants off.
2. In SQL Editor, run [schema.sql](database/schema.sql) once, then [seed.sql](database/seed.sql) and [permissions.sql](database/permissions.sql). Run the SQL checks and exercises linked in the milestone notes below.
3. Copy [`.env.example`](.env.example) to `.env` and set the two local values shown below. Restart Expo with `npx expo start --clear` after changing them.

| Environment variable | Value |
| --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Development Project URL |
| `EXPO_PUBLIC_SUPABASE_KEY` | Development publishable key, starting with `sb_publishable_` |

The root [Supabase client](utils/supabase.ts) reads the Expo variables. Home fetches category rows on mount and converts database IDs to strings. The dynamic category screen requests the category and its server-filtered products together. Product prices are normalized to numbers, and an odd row gets a layout spacer.

The PostgreSQL relationship is `products.category_id → category.id`. Each product belongs to one category, and a category can contain zero or more products. RLS is enabled on both catalogue tables. The `anon` and `authenticated` roles have SELECT and read policies on those tables. The project URL and publishable key are enough for the browser to read the public sample data. Keep database passwords and service-role or secret keys on trusted servers. [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)

The seeded images are temporary HTTPS raster placeholders. If the image host is unavailable, product text and the card background remain visible.

## Week 3 verification

- Run [check-schema.sql](database/check-schema.sql) for generated IDs, required fields, price validation, the foreign key, delete restriction and RLS.
- Run [queries.sql](database/queries.sql) for filters, joins, counts, sorting and a targeted image update. The hosted project also has Desk Cable Ties, inserted through Table Editor after the batch seed.
- Run the [Postman collection](database/campusstore.postman_collection.json) and inspect [the redacted results](docs/assignment-8/api-results.json). The guest PATCH was denied, and the follow-up GET confirmed the price remained ₹119.
- Open populated categories from Home, compare product counts, and check that the final card in five-item Lecture Kit matches the other cards. Dorm Corner demonstrates a valid empty catalogue. Use `/category/999999` for an unknown category.
- Reopen a category after a product insert or price edit in the development database. Check Back, Explore, Home search preview and Clear. The [Assignment 10 notes](docs/assignment-10/README.md) list error and native alert checks.

The Week 3 mobile recordings use Expo web with a local Supabase database for controlled test changes. The backend recordings show SQL and API verification results. Native alerts require an Android or iOS runtime.
