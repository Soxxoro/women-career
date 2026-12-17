# WOMEN CAREER — Technical Approach (One-Page Summary)

## 1. Frontend Tech Stack & Rationale
- **React 19 + Vite**: Fast local development and optimized production bundling.
- **Tailwind CSS v4**: Rapid, consistent implementation of the luxury editorial palette (`#55263D` Deep Burgundy, `#FAF5EF` Warm Cream, `#C69B68` Champagne Gold) and 92–96% full-screen responsive layouts.
- **Framer Motion**: Powers the 10-effect animation system (Dark-Mode Wipe, Number Odometer, Text Decode, Drag Lift, Avatar Fan-Out, Toast Stack, Swipe Actions, Checkmark Draw, Carousel Depth, Delete Collapse) with `prefers-reduced-motion` support.
- **React Router v7 & Lucide React**: Clean multi-portal routing and crisp iconography.

## 2. Frontend Demo Role Decisions
- Three distinct portals (`/member`, `/manager`, `/partner`) are simulated via `AuthContext` and `RoleGuard`.
- Partner isolation (`TechNova India` vs `FinEdge Capital`) is enforced in the frontend view layer to demonstrate strict programme boundaries.
- **Security Note**: `localStorage` and client-side role guards are strictly for prototype demonstration, not production security.

## 3. Built vs. Planned
- **Built**: Full editorial landing page, 3 role-based portals, 15-step Priya Returnship journey, Ananya/Meena/Fatima/Lakshmi/Rukmini profiles, deterministic rule-based recommendations (*"Why am I seeing this?"*), duplicate detection & manual review queue, downloadable SVG certificates, communities, mentorships, and all 10 animation effects.
- **Planned (Production)**: Backend REST/GraphQL API, PostgreSQL database, OTP/OAuth authentication, server-side RBAC, and bulk CSV import processing.

## 4. Assumptions & Next Steps
- **Assumptions**: Single-browser evaluation where `localStorage` persists state across role switches.
- **Next Steps**: Connect `AppContext` actions to a Node.js/PostgreSQL backend, add regional language packs (starting with Kannada/Tamil/Hindi for Rukmini's low-bandwidth flow), and run usability testing with returning women.
