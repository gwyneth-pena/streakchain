# StreakChain

StreakChain is a habit-tracking web app. Users create daily habits with a monthly frequency goal, log each day they complete a habit, and review their progress through a monthly tracker, an annual overview, and a statistics dashboard. Users can also keep notes for each month.

The frontend is built with **Angular 21** and **Bootstrap 5**, and talks to a separate REST API.

## Screenshots

<img width="1404" height="482" alt="StreakChain screenshot 1" src="https://github.com/user-attachments/assets/eb0c6bb5-9d17-4e34-a763-73f9a7d18bd2" />
<img width="1404" height="422" alt="StreakChain screenshot 2" src="https://github.com/user-attachments/assets/f6bdad87-96a3-409a-a2f1-c0bbc8d1863f" />

## Features

### Accounts and authentication

- **Sign up** with first name, last name, email, and password (minimum 8 characters), or with Google.
- **Log in** with email and password, or with Google.
- **Forgot password:** request a reset email by entering your address.
- **Reset password:** set a new password from the link in the reset email (the `token` query parameter).
- **Log out** from the account menu in the header.
- Pages for habits, statistics, and annual logs require a logged-in session. Logged-out users are sent to the login page. Logged-in users are sent to the habit tracker when they open the home, login, signup, or password pages.

### Habit tracker (`/habit-tracker`)

- Add, edit, and delete habits. Each habit has a name, a monthly **frequency** (the number of days to perform it in a month, at least 1), and a **color**.
- Navigate between months. The current day is highlighted.
- Click a day cell to log a habit as done for that day. Click it again to remove the log.
- Each row shows how many days were logged this month against the goal. A row turns green once the goal is met.
- Download your habits as a file.
- A monthly **notes** board: add, edit, and delete notes for the selected month.

### Annual logs (`/yearly-streaks`)

- Shows the number of logs per habit for each month of a selected year, plus a yearly total.
- Switch between years and download the annual logs.

### Statistics (`/statistics`)

- Lists habits tracked this month.
- Doughnut chart of overall completion rate.
- Total number of logs, plus the habit with the longest streak.

### Other

- Global loading spinner during API requests.
- Toast notifications for success and error messages. Unexpected API errors show a generic message.
- Responsive layout for mobile and desktop.

## Pages and routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home (landing page with contact section) | Logged out only |
| `/signup` | Sign up | Logged out only |
| `/login` | Log in | Logged out only |
| `/forgot-password-request` | Request a password reset email | Logged out only |
| `/reset-password?token=...` | Set a new password | Logged out only |
| `/habit-tracker` | Monthly habit tracker and notes | Logged in |
| `/yearly-streaks` | Annual logs | Logged in |
| `/statistics` | Statistics dashboard | Logged in |
| `**` | Redirects to `/` | |

Route guards are in `src/app/shared/guards/`: `authGuard` protects logged-in pages, and `unauthGuard` protects logged-out pages.

## Configuration

Environment settings are in `src/environments/`:

| File | Used for |
| --- | --- |
| `environment.ts` | Development (`ng serve`, `ng build --configuration development`) |
| `environment.prod.ts` | Production builds (the default `ng build`) |

Both files define the same keys:

| Key | Description |
| --- | --- |
| `API_URL` | Base URL of the StreakChain REST API. Development uses `http://localhost:8000`; production uses the deployed API URL. |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID used by the "Sign in / Sign up with Google" button. |
| `APP_NAME` | Application name shown in page titles and messages. |
| `production` | `true` in production builds. |

Other settings:

- **Home page contact form:** the HubSpot form is loaded in `src/app/pages/home/home.ts` (portal ID, form ID, and region).
- **Authentication:** requests are sent with `withCredentials: true` (see `src/app/shared/interceptors/auth-interceptor.ts`), so the API must set a session cookie and allow credentialed CORS requests from the frontend origin.
- **Toast position:** configured in `src/app/app.config.ts`.
- **Global styles and theme:** brand colors, radii, and shadows are in `public/styles/colors.scss`. Global component styles are in `src/styles.scss`.
- **Build budgets:** configured in `angular.json` (initial bundle warning at 1.2 MB, error at 1.5 MB).

## API endpoints used

The frontend calls the following endpoints on `API_URL`:

| Area | Method | Endpoint |
| --- | --- | --- |
| Users | `POST` | `/users` (sign up) |
| Users | `POST` | `/users/login` (log in, email or Google token) |
| Users | `POST` | `/users/logout` |
| Users | `GET` | `/users/me` (current user, used for auth checks) |
| Users | `POST` | `/users/request-password-reset` |
| Users | `POST` | `/users/reset-password` |
| Habits | `GET` | `/habits` |
| Habits | `POST` | `/habits` |
| Habits | `PATCH` | `/habits/{id}` |
| Habits | `DELETE` | `/habits/{id}` |
| Habits | `GET` | `/habits/download-streaks` |
| Habit logs | `GET` | `/habit-logs?year=...` |
| Habit logs | `POST` | `/habit-logs` |
| Habit logs | `DELETE` | `/habit-logs/{id}` |
| Habit logs | `GET` | `/habit-logs/download-yearly-streaks?year=...` |
| Notes | `GET` | `/notes` |
| Notes | `POST` | `/notes` |
| Notes | `PATCH` | `/notes/{id}` |
| Notes | `DELETE` | `/notes/{id}` |
| Statistics | `GET` | `/statistics` |

The backend API is not part of this repository.

## Project structure

```
src/
  app/
    app.routes.ts          Route definitions and guards
    app.config.ts          Providers (router, HTTP client, interceptors, toasts)
    pages/                 One folder per page (home, login, signup, habit-tracker, ...)
    shared/
      components/          Header, notes, Google sign-in button, modals
      guards/              authGuard, unauthGuard
      interceptors/        Auth (credentials) and API error handling
      services/            API services (users, habits, habit logs, notes, statistics)
  environments/            Environment configuration
  styles.scss              Global styles (Bootstrap theme and shared components)
public/
  images/                  Illustrations and logo
  styles/colors.scss       Brand palette and design tokens
  fonts/                   Roboto
```

## Requirements

- **Node.js** 22.12 or later (Angular 21 requires Node 20.19+ or 22.12+).
- **npm** 10 or later.
- A running StreakChain API, reachable at the `API_URL` in `src/environments/environment.ts`.

## Getting started

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser. The app reloads when you change source files.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server (`ng serve`) |
| `npm run build` | Production build into `dist/` |
| `npm run watch` | Development build that rebuilds on changes |
| `npm test` | Run unit tests with Vitest (`ng test`) |

Run tests in CI mode with `npx ng test --watch=false`.

## Testing

Unit tests use [Vitest](https://vitest.dev/) through the Angular unit-test builder. Spec files sit next to the code they test (`*.spec.ts`) and cover components, services, guards, and interceptors. End-to-end testing is not set up in this project.

## Notes

- The build may print a Sass warning about "unmatched selector: %". It comes from the keyframe rules in the `@ngxpert/hot-toast` styles and does not affect the app.
- Generate new components with `ng generate component <name>`. Run `ng generate --help` to see the other schematics.
