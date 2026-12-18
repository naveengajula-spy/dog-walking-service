# Dog Walking Service — Static Landing Page (ENG-11833)

A responsive, zero-framework static landing page built for the **Dog Walking Service** floor staff to replace manual paper logs and spreadsheets with a fast, reliable digital interface.

## Overview
- **Ticket ID:** ENG-11833
- **Priority:** P1 (High)
- **Owner:** Gajula Naveen (`PDIT-INT-1244`)
- **Reporter:** Amit Sharma

## Key Features
- **Semantic HTML5 & Monochromatic CSS:** Pure HTML5/CSS3 layout with a grayscale corporate palette, `16px`/`32px` spacing steps, keyboard focus rings, and ARIA labels (no React, Tailwind, or Bootstrap).
- **Empty State Handling:** Displays a clear **"No data found"** message when search results are empty.
- **Slow 3G Feedback:** Shows a loading indicator during async schedule filtering so staff on spotty connections never see a frozen screen.
- **Form Validation:** Blocks missing or invalid email submissions and highlights invalid fields in red with inline error messages.
- **Security (XSS Protection):** Sanitizes user text inputs before rendering or saving to state.
- **Simulated Telemetry:** Logs `[Analytics] User interacted with Static Landing Page: ...` to the browser console on key actions.

## Project Structure
```text
dog-walking-service/
├── index.html      # Semantic HTML5 markup & ARIA labels
├── styles.css      # Monochromatic corporate CSS (16px/32px steps)
├── app.js          # Sanitization, validation, search, loading & analytics
├── app.test.js     # Vitest unit tests
├── PROMPTS.md      # Prompt traceability log
└── README.md       # Project documentation