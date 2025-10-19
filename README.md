# Workflow CA Project

![Node.js](https://img.shields.io/badge/Node.js-14+-green)
![Vite](https://img.shields.io/badge/Vite-3.x-blue)
![Playwright](https://img.shields.io/badge/Playwright-E2E-red)
![Vitest](https://img.shields.io/badge/Vitest-Unit-yellow)

---

## Project Setup

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd workflow-repo-ca
```

2. **Install dependencies**

```bash
npm install
```

3. **Environment variables**

Create a `.env` file in the root directory. Include the following variables (do **not** include actual values in the repo):

```
TEST_USERNAME=your_test_username
TEST_PASSWORD=your_test_password
```

Ensure `.env` is listed in `.gitignore`.

You can provide an `.env.example` file for reference:

```
TEST_USERNAME=your_test_username
TEST_PASSWORD=your_test_password
```

---

## Available Scripts

| Script               | Description                                                        |
| -------------------- | ------------------------------------------------------------------ |
| `npm run dev`        | Starts the Vite development server and watches Tailwind CSS files. |
| `npm run lint`       | Runs ESLint on all JavaScript files.                               |
| `npm run format`     | Formats code using Prettier.                                       |
| `npm run test`       | Runs unit tests using Vitest.                                      |
| `npm run test:watch` | Runs unit tests in watch mode (re-runs on file changes).           |
| `npm run test:e2e`   | Runs end-to-end tests using Playwright.                            |

---

## Running the Application

1. Start the development server:

```bash
npm run dev
```

2. Open your browser at:

```
http://localhost:5173
```

---

## Running Tests

* **Unit tests** (Vitest):

```bash
npm run test
```

* **End-to-end tests** (Playwright):

```bash
npm run test:e2e
```

> Make sure the dev server (`npm run dev`) is running before running e2e tests.

---

## Notes

* `.env` file must not be committed. Only `.env.example` is included for reference.
* End-to-end tests check the login functionality and navigation to venue details.
* Unit tests cover utility functions and basic app behavior.
* (the e2e test for navigation only confirms the loading of the venue list because i couldnt find a class for "Venue Items" to click on so i got stuck)
