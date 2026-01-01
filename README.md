# Frontend Assignment Documentation

Project Name: **Spin & Win Reward System**

Technology: **React**, **Redux Toolkit**, **TypeScript**, **React Router**, **Tailwind CSS**, **Framer Motion**, **Vite**

Deadline: **05 January 2026**

## 1. Project Overview

This frontend web application implements a **Spin-the-Wheel** reward system where users:

1. Log in using dummy credentials
2. Spin a wheel to get a result (win prize or no win)
3. Open only the won gift
4. Fill a claim form (Name, Email, Phone, Address)
5. See a thank you confirmation screen

The UI is modern, responsive, and keyboard accessible.

## 2. User Flow

1. Login with dummy credentials
2. Spin the reward wheel
3. Prize win → gift selection → reveal modal OR no win → better luck + retry
4. Fill claim form
5. Thank you confirmation page (no back navigation)

## 3. Dummy Login Credentials (For Testing)

- user1@test.com / password123
- user2@test.com / password123
- user3@test.com / password123
- user4@test.com / password123
- user5@test.com / password123

## 4. Technology Stack

- React.js
- Redux Toolkit
- React Router
- Tailwind CSS
- Framer Motion
- Vite

## 5. Redux Store Structure

The store is split into these slices:

- `authSlice` – login state
- `wheelSlice` – spinning + result state
- `prizeSlice` – selected prize
- `claimSlice` – claim submission status

## 6. Wheel Functionality

- The wheel is rendered using **SVG**.
- Spin animation is driven by **requestAnimationFrame**.
- Result is a random index across 5 segments:
  - 4 gifts
  - 1 “Better Luck Next Time” (NO_WIN)

## 7. Form Validation

Claim form validates client-side:

- All fields required
- Email format validation
- Phone must be numeric and 7–15 digits

## 8. Accessibility & Performance

- Keyboard-accessible buttons
- ARIA labels for wheel + form elements
- Responsive layout for mobile/desktop
- Optimized animation loop for spinning

## 9. Deployment

Recommended: Vercel (CI/CD).

## 10. Run Locally

```bash
npm install
npm run dev
```

## Sound Files

Optional sound effects can be added in `public/sounds/`.
See `public/sounds/README.md` for the expected filenames.
