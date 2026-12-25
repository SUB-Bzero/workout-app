# ⚡ PULSE — Your Perfect Workout App

A personal fitness app: take physique check-in photos, get a workout plan built for your goal and body, and track every bit of progress.

## Features

- **🔐 Login accounts** — email + password sign-in/sign-up, powered by Supabase Auth. Every account sees only its own data (Row Level Security).
- **☁️ Cloud sync** — photos, workouts, measurements, plan and profile sync to Supabase automatically. Offline mode supported: keep using it without an account, or import local data into an account later.
- **📸 Photo check-ins** — camera capture or upload (auto-compressed), before/after wipe slider, transformation timeline.
- **🧬 Physique analysis** — BMI, body-fat estimate, lean mass, calorie & protein targets, ranked training priorities from your focus muscles.
- **🏋️ Plan generator** — splits for 2–6 days/week, tailored to goal (muscle/fat-loss/strength/tone), level and equipment. Exercise swaps + 45-exercise library.
- **📈 Progress** — weight & measurement charts, per-set workout logger with rest timer, PRs, 28-day consistency grid, data export (JSON).

## Stack

- Plain HTML/CSS/JS (no build step) — served by any static file server
- [Supabase](https://supabase.com) — Auth + Postgres (`profiles`, `photos`, `measurements`, `workouts`, `plans` tables, RLS-protected)
- Project: `pulse-workout` (ref `kqnarhwjqsujihgeypap`, region eu-west-1)
- Config lives in `config.js` (public publishable/anon key — safe for frontend; RLS enforces privacy)

## Run

```bash
python3 -m http.server 8765
# open http://localhost:8765
```

## Security notes

- The anon key in `config.js` is public by design — it cannot read anything without a logged-in session.
- All tables have `auth.uid() = user_id` RLS policies for SELECT/INSERT/UPDATE/DELETE.
