# Product Requirements Document (PRD): Local Cafe Finder

## 1. Product Overview & Guardrails

- **Objective:** Build a mobile-first web application allowing locals to discover, filter, and review cafes based on utility-focused metrics (power outlets, WiFi, noise) and vibe tags.
- **Target Audience:** Remote workers, students, casual coffee drinkers, and small groups looking for specific venue atmospheres.
- **Tech Stack:** React.js (JavaScript/JSX only — **no TypeScript**), Vite, Tailwind CSS, and Supabase (PostgreSQL, Auth, Storage).
- **Anti-Scope Creep Rule (MVP Guardrails):**
  - **IN SCOPE:** Public cafe directory, attribute-based ratings, vibe tags, search/filter, user authentication, and user-submitted reviews.
  - **OUT OF SCOPE (Do Not Build in V1):** Cafe owner dashboards, table booking/reservations, payment processing, social following/friend feeds, interactive map clustering (use simple Google Maps external links for MVP), or gamification/badges.

---

## 2. Rating System & Vibe Taxonomy

To keep the UI scannable on mobile screens, ratings use a **1–5 scale** calculated dynamically from user reviews, paired with **predefined selectable tags** (preventing messy duplicate user-created tags).

### Rating Metrics (1–5 Scale)

| Metric                        | 1 Star (Low)                   | 5 Stars (High)                                  |
| :---------------------------- | :----------------------------- | :---------------------------------------------- |
| **Power Outlets (Plug-ins)**  | None available                 | Outlets at almost every table                   |
| **WiFi Reliability**          | No WiFi / Broken               | Fast, stable, handles video calls               |
| **Noise Level**               | Loud / Club-like               | Quiet / Library-like (Note: 5 = Best for focus) |
| **Coffee & Menu Quality**     | Subpar / Instant               | Specialty-grade / Great pastries                |
| **Seating & Ergonomics**      | Cramped stools / Uncomfortable | Spacious tables / Cushioned chairs              |
| **General Atmosphere**        | Cold / Chaotic                 | Warm, welcoming, great lighting                 |
| **Price Value** _(Suggested)_ | Overpriced for portion/quality | Great value / Budget-friendly                   |

### Predefined "Best For" Vibe Tags

Users select up to 3 tags when submitting a review; the top 3 most-voted tags display on the cafe's card:

- `Best for Deep Study`
- `Remote Work Friendly`
- `Birthday & Group Hangouts`
- `Quick Coffee Grab`
- `Cozy Date Spot`
- `Outdoor / Patio Vibes`
- `Late Night Open`

---

## 3. Core MVP Functionalities

### F1: Cafe Discovery Feed (Home)

- **Mobile-First Card Grid:** Single-column stack on mobile (`grid-cols-1`), expanding to 2–3 columns on tablet/desktop (`md:grid-cols-2 lg:grid-cols-3`).
- **Card Anatomy:** Cover photo, Cafe Name, Neighborhood/Address snippet, Overall Score, Top 3 Metric Badges (e.g., WiFi 4.8, Plugs 4.5, Noise 4.2), and Top 2 "Best For" Tags.
- **Search & Filter Bar:**
  - Text search by cafe name or neighborhood.
  - Horizontal scrollable pill bar on mobile for "Best For" tags.
  - Quick toggles: "High WiFi (4+)", "Lots of Plugs (4+)", "Quiet (4+)".

### F2: Cafe Detail View

- **Header:** Full-width hero image, name, address with a direct `"Open in Google Maps"` external link, and opening hours text.
- **Ratings Breakdown:** Visual progress bars for all 7 rating metrics showing the average score and total review count.
- **Vibe Tag Cloud:** Displays all community-applied tags with vote counts (e.g., `Best for Deep Study (14)`).
- **Reviews Feed:** Chronological list of user reviews showing reviewer display name, date, individual metric scores, and written comment.

### F3: Authentication & User-Submitted Reviews

- **Auth Flow:** Simple Email/Password or Magic Link via Supabase Auth. Unauthenticated users can browse everything; logging in is only required to submit a review or add a missing cafe.
- **Review Submission Modal/Page:**
  - Interactive 1–5 star/pill selectors for all 7 metrics.
  - Multi-select pills for "Best For" tags (max 3).
  - Optional text review (max 500 characters).
  - **Constraint:** One review per user per cafe (users can edit their existing review).

### F4: Add a New Cafe (Crowdsourced Growth)

- Logged-in users can submit a new cafe if it is missing from the directory.
- **Fields:** Cafe Name, Neighborhood, Google Maps URL, Opening Hours, Cover Image upload (stored in Supabase Storage bucket `cafe-images`), plus their initial review.

---

## 4. Supabase Database Schema & Architecture

### Tables

1.  `profiles`: `id` (uuid, PK, references `auth.users`), `username` (text), `created_at` (timestamptz).
2.  `cafes`: `id` (uuid, PK), `name` (text), `neighborhood` (text), `address` (text), `google_maps_url` (text), `hours` (text), `image_url` (text), `created_by` (uuid, FK), `created_at` (timestamptz).
3.  `reviews`: `id` (uuid, PK), `cafe_id` (uuid, FK), `user_id` (uuid, FK), `rating_plugs` (int2), `rating_wifi` (int2), `rating_noise` (int2), `rating_coffee` (int2), `rating_seating` (int2), `rating_atmosphere` (int2), `rating_value` (int2), `tags` (text[]), `comment` (text), `created_at` (timestamptz).
    - _Unique Constraint:_ `(cafe_id, user_id)` to prevent review spamming.

### Row Level Security (RLS) Rules

- `cafes` & `reviews`: `SELECT` allowed for `public` (anon + authenticated).
- `cafes`: `INSERT` allowed for `authenticated` users.
- `reviews`: `INSERT`, `UPDATE`, `DELETE` allowed only where `auth.uid() = user_id`.

---

## 5. Mermaid Architecture & Flow Diagrams

Save these blocks as `.mmd` files in a `/docs` folder in your repository so the developer can reference them directly in VS Code.

### File 1: `docs/database-erd.mmd` (Supabase Schema)

```mermaid
erDiagram
    USERS ||--o{ PROFILES : has
    PROFILES ||--o{ CAFES : submits
    PROFILES ||--o{ REVIEWS : writes
    CAFES ||--o{ REVIEWS : receives

    USERS {
        uuid id PK
        string email
    }

    PROFILES {
        uuid id PK, FK
        string username
        timestamp created_at
    }

    CAFES {
        uuid id PK
        string name
        string neighborhood
        string address
        string google_maps_url
        string hours
        string image_url
        uuid created_by FK
        timestamp created_at
    }

    REVIEWS {
        uuid id PK
        uuid cafe_id FK
        uuid user_id FK
        int rating_plugs
        int rating_wifi
        int rating_noise
        int rating_coffee
        int rating_seating
        int rating_atmosphere
        int rating_value
        text_array tags
        string comment
        timestamp created_at
    }
```
