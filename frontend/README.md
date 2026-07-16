# Online Government Exam Companion — Standalone Demo (No Backend Needed)

This is a **fully working** version of the frontend that runs entirely in
your browser — no Java/Spring Boot, no MySQL, nothing to install or start.

`js/api.js` in this package is a complete mock backend: it re-implements
every real endpoint's logic (registration/login, the eligibility matching
engine, study-plan generation, weak-area classification, application-stage
tracking, admin CRUD) using `localStorage` as its "database". Every page
calls this the exact same way it would call the real REST API, so the whole
site — every button, form and page — actually works.

## How to run it

Just double-click **`index.html`**. That's it.

(Serving it with `python3 -m http.server` also works, but isn't required —
this version has no CORS/fetch dependency on an external server.)

## Try it out

**As a student:**
1. Go to **Register** and create an account (or log in with a seeded one
   below) — eligibility is calculated automatically the moment you log in.
2. Check **Eligible Exams** to see which of the 7 seeded exams you match,
   and why (or why not).
3. Browse **Exam Hub**, search/filter exams, view full details.
4. Build a plan on **Study Planner** — pick an exam, set your months and
   daily hours, and get a real generated month-by-month roadmap.
5. Log a couple of entries on **Progress Tracker** and **Weak Area
   Analyzer** and watch the dashboard numbers update.
6. Start tracking an application on **Application Tracker** and move it
   through the six stages.

**As an admin:** go to `admin-login.html` (**admin** / **admin123**) to add,
edit or delete exams and push notifications — they show up immediately for
students.

## Seeded demo accounts

| Role    | Login | Password |
|---------|-------|----------|
| Admin   | `admin` | `admin123` |
| Student | `arun.kumar@example.com` (has sample progress/weak-area/application data already) | `password123` |
| Student | `priya.sharma@example.com` / `karthik.raja@example.com` / `divya.menon@example.com` | `password123` |

## Resetting the demo

All demo data lives in your browser's `localStorage` under the key
`egec_demo_db_v1`. To wipe it and start fresh, open the browser console on
any page and run:
```js
resetDemoData()
```
or just clear site data for this page in your browser settings.

## Going from demo to production

This package is for demoing/reviewing the UI only. When you're ready to
connect it to the real Spring Boot + MySQL backend, just swap `js/api.js`
back to the real fetch-based version (from the full-stack project package)
— every page calls the exact same `api.get/post/put/del` functions either
way, so nothing else needs to change.
