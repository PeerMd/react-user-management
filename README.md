# React User Management

A User Management application built with **React, TypeScript, and Vite**, demonstrating frontend engineering practices including reusable components, API integration, component documentation, automated testing, and CI/CD.

## Project Overview

This project demonstrates how to build and maintain a structured React application using modern frontend development tools and testing practices.

Users can be created, viewed, edited, and deleted through a simple user management interface.

## Features

- User CRUD operations (Create, Read, Update, Delete)
- Reusable and typed UI components
- Form handling and validation
- Custom React hook for user management
- Axios-based API service layer
- Mock API integration using MSW
- Component development and documentation with Storybook
- Unit and component testing with Vitest and React Testing Library
- API integration testing with MSW
- End-to-end testing with Playwright
- Automated CI pipeline using GitHub Actions

## Tech Stack

| Category              | Technologies              |
| --------------------- | ------------------------- |
| Frontend              | React, TypeScript         |
| Build Tool            | Vite                      |
| Styling               | Tailwind CSS              |
| UI Icons              | Lucide React              |
| API Client            | Axios                     |
| API Mocking           | Mock Service Worker (MSW) |
| Component Development | Storybook                 |
| Unit Testing          | Vitest                    |
| Component Testing     | React Testing Library     |
| E2E Testing           | Playwright                |
| Code Quality          | Oxlint                    |
| Version Control       | Git, GitHub               |
| CI/CD                 | GitHub Actions            |

## Project Structure

```text
user-managment/
├── .github/
│   └── workflows/
│       └── ci.yml
├── .storybook/
│   ├── main.ts
│   └── preview.tsx
├── e2e/
│   └── users.spec.ts
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Button.stories.tsx
│   │       ├── Button.test.tsx
│   │       ├── Input.tsx
│   │       ├── Input.stories.tsx
│   │       └── Input.test.tsx
│   ├── features/
│   │   └── users/
│   │       ├── components/
│   │       │   ├── UserForm.tsx
│   │       │   ├── UserForm.stories.tsx
│   │       │   ├── UserForm.test.tsx
│   │       │   ├── UserList.tsx
│   │       │   ├── UserList.stories.tsx
│   │       │   └── UserList.test.tsx
│   │       ├── hooks/
│   │       │   ├── useUsers.ts
│   │       │   └── useUsers.test.ts
│   │       ├── services/
│   │       │   ├── userService.ts
│   │       │   └── userService.test.ts
│   │       └── types/
│   │           └── user.types.ts
│   ├── lib/
│   │   └── axios.ts
│   ├── mocks/
│   │   ├── browser.ts
│   │   └── handlers.ts
│   ├── test/
│   │   └── setup.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── playwright.config.ts
├── vite.config.ts
└── package.json
```

## Architecture

The application follows a feature-based structure with separation of concerns.

- **Components:** Reusable UI components such as Button, Input, UserForm, and UserList.
- **Custom Hook:** `useUsers` manages user-related state and operations.
- **Service Layer:** `userService` handles API requests through Axios.
- **API Mocking:** MSW intercepts API requests and provides mock responses during development and testing.
- **Types:** Shared TypeScript interfaces and payload types.

### API Flow

```text
React Components
       |
       v
   useUsers Hook
       |
       v
  userService
       |
       v
  Axios Instance
       |
       v
  MSW Handlers
       |
       v
  Mock API Response
       |
       v
  React UI Update
```

> MSW provides an in-memory mock API for this project. It does not connect to a persistent production backend, so mock data resets when the application or mock worker restarts.

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/PeerMd/react-user-management.git
```

Navigate into the project:

```bash
cd react-user-management
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Available Scripts

| Command                   | Description                      |
| ------------------------- | -------------------------------- |
| `npm run dev`             | Start development server         |
| `npm run build`           | Build the production application |
| `npm run preview`         | Preview production build         |
| `npm run lint`            | Run Oxlint                       |
| `npm run test`            | Run unit tests in watch mode     |
| `npm run test:run`        | Run unit tests once              |
| `npm run test:storybook`  | Run Storybook interaction tests  |
| `npm run storybook`       | Start Storybook                  |
| `npm run build-storybook` | Build Storybook                  |

## Testing

### Unit and Component Tests

Vitest and React Testing Library are used to test:

- Reusable UI components
- Form validation and interactions
- User list rendering and actions
- Custom hook behavior

Run:

```bash
npm run test:run
```

### API Integration Tests

MSW is used to mock API responses and test the Axios-based service layer.

### Storybook

Storybook provides an isolated environment to develop, preview, and document reusable components.

Start Storybook:

```bash
npm run storybook
```

### End-to-End Tests

Playwright tests the user management workflow through a real browser.

Run:

```bash
npx playwright test
```

View the HTML report:

```bash
npx playwright show-report
```

## CI/CD – GitHub Actions

A GitHub Actions workflow is configured to run automatically on pushes and pull requests targeting the `main` and `master` branches.

The pipeline performs:

1. Checkout repository
2. Setup Node.js
3. Install dependencies using `npm ci`
4. Run Oxlint
5. Build the application
6. Run unit tests
7. Install Playwright Chromium
8. Run end-to-end tests

**Latest CI status:** Successful  
**Unit test results:** 22 passing tests across 6 test files.

## Future Improvements

- Integrate a persistent backend API
- Add authentication and authorization
- Implement pagination and search
- Add API error handling and retry strategies
- Add role-based access control

## Repository

GitHub: https://github.com/PeerMd/react-user-management
