# Kenicafe

**Find a cafe that fits your vibe.**

Kenicafe is a mobile-first web app to discover, filter, and review
cafes in Kenitra, Morocco, by the things that actually matter when
you sit down to work or study: Wi-Fi speed, power outlets, how quiet
it is, coffee quality, seating, atmosphere, and value for money.

🚧 Currently in development.

## Features (in progress)

- ☕ Cafe directory with search and filters
  (high Wi-Fi, lots of plugs, quiet)
- ⭐ Community ratings across 7 attributes
- 🏷️ "Best For" vibe tags. deep study, remote work, group hangouts, and more
- 🔐 Accounts and user reviews
- ➕ Crowdsourced cafe submissions

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Supabase (database, authentication, row-level security)

## Running Locally

```bash
npm install
npm run dev
```

Create a `.env` file in the project root with your Supabase project
URL and anon key:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Author

**Omar Zeini** — front-end developer based in Kenitra, Morocco.
GitHub: https://github.com/omarzeini

```
