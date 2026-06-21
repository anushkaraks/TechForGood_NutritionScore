# Nutrition Score Calculator

A privacy-first web application that helps users evaluate the nutritional quality of their daily food intake through a simple and easy-to-understand scoring system.

Users can record foods consumed during breakfast, lunch, dinner, and snacks. The application analyzes the entered meals and generates a Nutrition Score out of 100, highlighting nutritional strengths, potential gaps, and actionable recommendations for healthier eating habits.

---

## Overview

Nutrition Score Calculator is designed to provide a quick assessment of daily dietary quality without requiring account creation, subscriptions, or external services.

The application focuses on four key nutritional areas:

* Protein intake
* Fiber intake
* Sugar consumption
* Overall meal balance

Based on these factors, users receive a comprehensive nutrition report along with personalized suggestions for improvement.

---

## Key Features

### Meal Tracking

* Add multiple food items for breakfast, lunch, dinner, and snacks
* Record food quantities using standard serving sizes
* Easily update or remove meal entries

### Food Catalog

* Search from a built-in catalog of commonly consumed foods
* Select foods quickly without manual nutritional calculations

### Nutrition Analysis

* Calculate an overall Nutrition Score out of 100
* View individual scores for:

  * Protein
  * Fiber
  * Sugar
  * Meal Balance
* Identify dietary strengths and areas for improvement

### Personalized Recommendations

* Receive practical nutrition suggestions based on meal patterns
* Understand which nutrients may be lacking
* Learn simple ways to improve overall diet quality

### User Experience

* Responsive design for mobile, tablet, and desktop devices
* Load a balanced sample day for demonstration purposes
* Automatically save meal data in the browser
* Print nutrition reports for future reference

---

## Scoring Methodology

The Nutrition Score is calculated using a transparent rule-based system.

| Category     | Weight | Evaluation Criteria                                                   |
| ------------ | -----: | --------------------------------------------------------------------- |
| Protein      |    30% | Estimated protein intake from entered foods                           |
| Fiber        |    25% | Fiber contribution from fruits, vegetables, legumes, and whole grains |
| Sugar        |    20% | Presence of added sugars and highly sweetened foods                   |
| Meal Balance |    25% | Variety across major food groups and overall dietary balance          |

### Final Score Formula

```text
Nutrition Score =
(Protein Score × 0.30) +
(Fiber Score × 0.25) +
(Sugar Score × 0.20) +
(Meal Balance Score × 0.25)
```

The resulting score provides a general indication of dietary quality for the day.

---

## Technology Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Vite

### Storage

* Browser LocalStorage

### Deployment

* Static web application
* No backend required
* No database required
* No paid APIs or external services

---

## Privacy and Data Security

Nutrition Score Calculator follows a privacy-first approach.

* No user accounts
* No authentication system
* No cloud storage
* No tracking or analytics
* No data collection

All meal entries and nutrition reports are stored locally in the user's browser using LocalStorage and never leave the device.

---

## Running the Project Locally

### Prerequisites

* Node.js 20 or later
* npm

### Installation

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local development URL displayed in the terminal.

---

## Available Scripts

```bash
npm run dev
```

Starts the development server.

```bash
npm run typecheck
```

Runs TypeScript type checking.

```bash
npm run build
```

Creates an optimized production build.

```bash
npm run preview
```

Previews the production build locally.

---

## Project Structure

```text
src/
│
├── App.tsx
│   Main application and shared state management
│
├── Calculator.tsx
│   Meal entry and nutrition input interface
│
├── Results.tsx
│   Nutrition analysis and recommendations
│
├── components.tsx
│   Reusable UI components
│
├── data.ts
│   Food catalog and nutritional reference data
│
├── scoring.ts
│   Nutrition scoring and recommendation engine
│
├── storage.ts
│   LocalStorage utilities
│
└── types.ts
    Shared TypeScript definitions
```

---

## Future Enhancements

Potential improvements for future versions include:

* Expanded food database
* Nutrient breakdown charts and visualizations
* Weekly and monthly nutrition tracking
* Goal-based recommendations
* PDF report generation
* Export and import functionality
* Accessibility enhancements

---

## Disclaimer

The nutritional values used by the application are estimates based on reference serving sizes and common food composition data.

Actual nutritional content may vary depending on ingredients, preparation methods, portion sizes, and product brands.

This application is intended for educational and wellness purposes only and should not be considered a medical diagnosis, treatment recommendation, or substitute for professional healthcare advice.
