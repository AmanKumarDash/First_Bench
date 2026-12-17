# First Bench

Responsive React website for the First Bench educational services brief. Built with React, React Router and Vite.
The home page includes two slow, looping horizontal card rails that pause on hover, keyboard focus and reduced-motion preferences, alongside an audience-specific student/tutor switcher and a scroll-revealed vertical first-steps timeline.
The Programs page offers filterable draft learning tracks with proposed class stages and original First Bench batch names. About includes an interactive purpose-and-vision carousel and a student/family and tutor-focused content switcher. The homepage brings these sections together with fee-planning guidance and an honest review placeholder until verified feedback is available.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Stop the server with `Ctrl+C`.

## Other commands

```powershell
npm run build
npm run preview
```

## Project structure

- `src/pages/` contains the independent Home, About, Services, Programs, Find Tutor, Become Tutor, Billing, Contact and Not Found pages.
- `src/components/` contains shared navigation, footer, splash screen, reveal animation, and enquiry form components.
- `src/data/learningTracks.js` is the source for proposed batch names, class stages and categories. These are working concepts, not confirmed programs, schedules, rates or service guarantees.
- `src/lib/createBillPdf.js` generates the browser-side statement PDF.
- `public/first-bench-logo.png` is the supplied brand logo.
- `public/images/` contains illustrative learning photography used across the pages. Pexels photo IDs 8613082, 5212345, 5212327 and 4145190 are used for tutor/student imagery; `learning-together.jpg` is from Unsplash. These stock photos do not depict confirmed First Bench tutors or learners.
- `styles.css` contains shared responsive styles and print rules.

The app uses browser routes such as `/about` and `/billing`. Configure the hosting provider to rewrite unknown routes to `index.html` when deploying as a static SPA.

## Before launch

Replace or approve the illustrative service/program copy and confirm the exact offerings, privacy wording and contact details. Configure and test a secure enquiry destination before presenting the forms as operational. Confirm the statement wording and whether additional billing fields are required. The initial release does not include accounts, a database, payment processing, tutor matching or billing history.
