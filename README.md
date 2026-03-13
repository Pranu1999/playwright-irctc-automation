# IRCTC Playwright Automation Project

## Project Overview

This project automates key user scenarios on the **IRCTC Train Search website** using **Playwright with JavaScript** and the **Page Object Model (POM)** design pattern.
The automation suite validates important functionalities such as navigation, form validation, train search, and train list verification.

The goal of this project is to demonstrate **end-to-end UI automation, locator strategy, and structured test design**.

---

# Tech Stack

* Playwright
* JavaScript (Node.js)
* Page Object Model (POM)
* Git & GitHub

---

# Project Structure

```
playwright-IRCTC-Automation
│
├── pages
│   ├── HomePage.js
│   └── TrainListPage.js
│
├── tests
│   ├── navigation.spec.js
│   ├── formValidation.spec.js
│   ├── trainSearch.spec.js
│   └── trainList.spec.js
│
├── playwright.config.js
└── package.json
```

---

# Test Modules

## Module 1 – Navigation

Tests related to navigation and UI links.

### Test Cases

1. **Homepage**

   * Open IRCTC website
   * Verify page title contains *IRCTC*

2. **Footer Link Navigation**

   * Click **Help & Support**
   * Verify new page is opened successfully

---

## Module 2 – Form Validation

Validates search form input conditions.

### Test Cases

1. **Empty Search Validation**

   * Click search without entering stations
   * Verify validation message

2. **Only From Station Filled Validation**

   * Fill *From Station*
   * Leave *To Station* empty
   * Verify validation error

3. **Same From and To Station Validation**

   * Enter the same station for *From* and *To*
   * Verify error message

---

## Module 3 – Train Search

Tests related to train search functionality.

### Test Cases

1. **Valid Search Train Between Two Stations**

   * Enter source and destination stations
   * Perform search
   * Verify train results appear

2. **Station Auto Suggestion Validation**

   * Enter station name
   * Verify auto-suggestion dropdown appears

3. **Swap Station Functionality**

   * Swap *From* and *To* stations
   * Verify stations are exchanged correctly

---

## Module 4 – Train List Validation

Validates information displayed in the train results list.

### Test Cases

1. **Train List Visible**

   * Perform valid search
   * Verify train list is displayed

2. **Train Details Validation**

   * Verify first train details:

     * Train Name
     * Departure Time
     * Arrival Time
     * Duration
     * Available Classes

3. **Modify Search Functionality**

   * Change journey date
   * Click **Modify Search**
   * Verify updated results

---

# Automation Challenges

While automating IRCTC website, the following challenges were encountered:

* **Dynamic Angular elements**
* **Auto-suggestion dropdown handling**
* **Multiple elements with same locators**
* **Handling new tabs for navigation links**
* **Dynamic train list loading**
* **Ads and promotional banners appearing dynamically**
* **Synchronization issues caused by dynamic UI rendering**

These challenges were handled using:

* Scoped locators
* Playwright auto-wait mechanisms
* Proper locator strategies
* Page Object Model architecture

---

# How to Run the Tests

Install dependencies:

```
npm install
```

Run tests:

```
npx playwright test
```

Run tests in headed mode:

```
npx playwright test --headed
```

---

# Author

Pranay Lande
Automation Tester
