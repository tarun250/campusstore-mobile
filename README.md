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

The screenshots and silent demos use the Expo web preview at a phone-sized viewport. React Native alerts need an Android or iOS run to display.

## Final app preview

| Home | Lecture Kit |
| --- | --- |
| ![CampusStore Home with the category grid](docs/assignment-5/home.png) | ![Lecture Kit with two product cards](docs/assignment-5/feature.png) |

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
└── data/
    ├── categories.ts
    ├── images.ts
    └── products.ts
assets/catalog/
docs/assignment-1/ through docs/assignment-5/
```

## TypeScript models

| Model | Fields |
| --- | --- |
| Category | `id: string`, `name: string`, `image: string` |
| Product | `id: string`, `categoryId: string`, `name: string`, `price: number`, `quantity: string`, `image: string` |

`Product.categoryId` points to `Category.id`. The images map resolves image keys to bundled assets. ProductCard takes an `onAdd: (product: Product) => void` callback.

## Test scenarios

- Type `notebooks` on Home and look for the trimmed search preview. Enter spaces and confirm the preview disappears. Tap Clear and confirm it resets the field.
- Open Lecture Kit, Study Breaks, Desk Gear, and Bottle Bar. Each should show two products from the selected category in one row.
- On Android or iOS, tap **ADD** on Grid Notebook and then Gel Pen Set. Each alert should name the selected item and say that the cart is coming soon.
- Open Dorm Corner and confirm that **No products yet** appears with a zero count. Open `campusstore://category/999` in a build registered for that scheme, or `/category/999` in the browser preview, to see **Category not found**.
- Use Back from a category opened on Home. Switch to Explore, then back to Home.

## Week 3 backend milestones

- [Assignment 6](docs/assignment-6/README.md) adds the relational catalogue schema and constraint checks. Each product references one category, and a category can contain many products.
- [Assignment 7](docs/assignment-7/README.md) adds the original catalogue seed, SQL exercises, and expected results.
- [Assignment 8](docs/assignment-8/README.md) adds the read-only grants, RLS policies and a credential-free Postman collection.
- [Assignment 9](docs/assignment-9/README.md) connects Expo to Supabase and loads live Home categories.
