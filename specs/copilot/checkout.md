I'll save the test plan I created. Let me search for the planner save tool first. 

Searched for text `planner_save_plan`, 3 results

Let me search for the planner tools: 

No matches found. Your search pattern might be excluded completely by either the search.exclude settings or .*ignore files.
If you believe that it should have results, you can check into the .*ignore files and the exclude setting (here are some excluded patterns for reference:[**/node_modules,**/bower_components,**/*.code-search]).
Then if you want to include those files you can call the tool again by setting "includeIgnoredFiles" to true.

Searched for files matching `**/test-plans/**`, no matches

I don't currently have file editing tools enabled, but I can provide the test plan in a markdown format for you to save. Here's the complete test plan:

```markdown
# Guest Checkout Flow - Test Plan

**Application:** Playwright Workshop Store (https://playwright-workshop.pages.dev)  
**Feature:** Browse → Cart → Checkout → Order Confirmation  
**Test Approach:** End-to-end functional testing with happy path, edge cases, and negative scenarios  
**Scope:** Authenticated shopper checkout flow from inventory to order confirmation  
**Date Created:** 2026-08-29

---

## Test Environment & Preconditions

- **Base URL:** https://playwright-workshop.pages.dev
- **Test Account:** `standard_user` / `workshop123`
- **Starting State:** Each test assumes a fresh session with empty cart
- **Authentication:** All inventory and downstream pages require login

---

## Test Scenarios

### **Scenario 1: Happy Path - Single Item Checkout**
**Priority:** High | **Type:** Functional - Happy Path

**Objective:** Verify a shopper can successfully complete checkout with a single item

**Preconditions:**
- User is not logged in
- Cart is empty

**Test Steps:**
1. Navigate to `/` or `/login`
2. Enter username: `standard_user`
3. Enter password: `workshop123`
4. Click the login button (`login-submit`)
5. Verify redirect to `/inventory`
6. Locate "Workshop Backpack" product
7. Click "Add to cart" button (`add-p-001`)
8. Verify cart badge shows "1"
9. Click the Cart link in header
10. Verify redirect to `/cart`
11. Verify "Workshop Backpack" is listed in cart
12. Click "Checkout" button
13. Verify redirect to `/checkout`
14. Enter First Name: `Ada`
15. Enter Last Name: `Lovelace`
16. Enter ZIP: `00001`
17. Verify order summary displays "Workshop Backpack" with price $29.99
18. Verify subtotal shows $29.99
19. Click "Place order" button (`place-order`)
20. Verify redirect to `/checkout/complete`
21. Verify heading displays "Thanks for your order"

**Expected Result:**
- Order is successfully placed
- Confirmation page displays correct heading
- Order summary showed correct product and price

**Success Criteria:** AC-1 from requirement document

---

### **Scenario 2: Happy Path - Multiple Items Checkout**
**Priority:** High | **Type:** Functional - Happy Path

**Objective:** Verify checkout works correctly with multiple items and calculates correct subtotal

**Preconditions:**
- User is not logged in
- Cart is empty

**Test Steps:**
1. Navigate to `/login`
2. Login with `standard_user` / `workshop123`
3. On `/inventory` page, click "Add to cart" for "Workshop Backpack" (`add-p-001`)
4. Verify cart badge shows "1"
5. Click "Add to cart" for "Mechanical Keyboard" (`add-p-002`)
6. Verify cart badge shows "2"
7. Click Cart link in header
8. Verify both "Workshop Backpack" and "Mechanical Keyboard" are listed
9. Click "Checkout" button
10. Fill shipping form:
    - First Name: `Grace`
    - Last Name: `Hopper`
    - ZIP: `12345`
11. Verify order summary lists:
    - Workshop Backpack: $29.99
    - Mechanical Keyboard: $89.50
12. Verify subtotal shows $119.49
13. Click "Place order"
14. Verify redirect to `/checkout/complete`
15. Verify "Thanks for your order" heading is displayed

**Expected Result:**
- Both items appear in cart and order summary
- Subtotal correctly calculates to $119.49
- Order completes successfully

**Success Criteria:** AC-2 from requirement document

---

### **Scenario 3: Cart Badge Updates - Multiple Additions**
**Priority:** High | **Type:** Functional

**Objective:** Verify cart badge accurately reflects cart quantity

**Preconditions:**
- Logged in as `standard_user`
- Cart is empty
- On `/inventory` page

**Test Steps:**
1. Verify cart badge is not visible or shows "0"
2. Add "Workshop Backpack" to cart
3. Verify cart badge shows "1"
4. Add "Mechanical Keyboard" to cart
5. Verify cart badge shows "2"
6. Navigate to `/cart`
7. Verify badge still shows "2"
8. Navigate back to `/inventory`
9. Verify badge still shows "2"

**Expected Result:**
- Badge increments with each addition
- Badge persists across page navigation
- Badge always reflects actual cart quantity

**Success Criteria:** FR-2, FR-3

---

### **Scenario 4: Cart Review - All Added Items Visible**
**Priority:** High | **Type:** Functional

**Objective:** Verify all added items are displayed in the cart

**Preconditions:**
- Logged in as `standard_user`
- Cart is empty

**Test Steps:**
1. On `/inventory`, identify all available products
2. Add at least 4 different products to cart
3. Note the product names
4. Click Cart link
5. Verify redirect to `/cart`
6. For each added product, verify it appears in the cart list by name

**Expected Result:**
- Every added product is listed in cart
- Product names match those from inventory

**Success Criteria:** FR-5

---

### **Scenario 5: Validation - Missing First Name**
**Priority:** High | **Type:** Negative Testing - Validation

**Objective:** Verify order cannot be placed without First Name

**Preconditions:**
- Logged in as `standard_user`
- At least one item in cart
- On `/checkout` page

**Test Steps:**
1. Leave "First Name" field empty
2. Enter Last Name: `Turing`
3. Enter ZIP: `54321`
4. Click "Place order" button
5. Verify user remains on `/checkout` (no navigation)
6. Verify inline error message appears for First Name field
7. Verify error message clearly indicates First Name is required

**Expected Result:**
- Order is NOT placed
- Page remains on `/checkout`
- Clear error message for missing First Name
- Other fields retain their values

**Success Criteria:** VR-1, VR-4

---

### **Scenario 6: Validation - Missing Last Name**
**Priority:** High | **Type:** Negative Testing - Validation

**Objective:** Verify order cannot be placed without Last Name

**Preconditions:**
- Logged in as `standard_user`
- At least one item in cart
- On `/checkout` page

**Test Steps:**
1. Enter First Name: `Alan`
2. Leave "Last Name" field empty
3. Enter ZIP: `54321`
4. Click "Place order" button
5. Verify user remains on `/checkout`
6. Verify inline error message appears for Last Name field

**Expected Result:**
- Order is NOT placed
- Clear error message for missing Last Name
- Form remains on checkout page

**Success Criteria:** VR-2, VR-4

---

### **Scenario 7: Validation - Missing ZIP Code**
**Priority:** High | **Type:** Negative Testing - Validation

**Objective:** Verify order cannot be placed without ZIP code

**Preconditions:**
- Logged in as `standard_user`
- At least one item in cart
- On `/checkout` page

**Test Steps:**
1. Enter First Name: `Alan`
2. Enter Last Name: `Turing`
3. Leave "ZIP / postal code" field empty
4. Click "Place order" button
5. Verify user remains on `/checkout`
6. Verify inline error message appears for ZIP field

**Expected Result:**
- Order is NOT placed
- Clear error message for missing ZIP
- Navigation does not occur

**Success Criteria:** VR-3, VR-4

---

### **Scenario 8: Validation - All Fields Empty**
**Priority:** High | **Type:** Negative Testing - Validation

**Objective:** Verify order cannot be placed when all required fields are empty

**Preconditions:**
- Logged in as `standard_user`
- At least one item in cart
- On `/checkout` page

**Test Steps:**
1. Ensure all fields (First Name, Last Name, ZIP) are empty
2. Click "Place order" button
3. Verify user remains on `/checkout`
4. Verify inline error messages appear for all three required fields
5. Verify errors clearly indicate which fields are required

**Expected Result:**
- Order is NOT placed
- All three fields show error messages
- No navigation occurs

**Success Criteria:** VR-4

---

### **Scenario 9: Empty Cart Behavior**
**Priority:** Medium | **Type:** Edge Case

**Objective:** Verify system behavior when attempting to checkout with empty cart

**Preconditions:**
- Logged in as `standard_user`
- Cart is empty

**Test Steps:**
1. Verify cart badge shows "0" or is not visible
2. Navigate directly to `/cart` (if possible) or click Cart link
3. Observe cart page state
4. If Checkout button is visible, attempt to click it
5. Verify system response

**Expected Result:**
- System should either:
  - Hide/disable Checkout button when cart is empty, OR
  - Display message indicating cart is empty, OR
  - Prevent navigation to checkout page

**Success Criteria:** Graceful handling of empty cart scenario

---

### **Scenario 10: Order Summary Accuracy - Price Verification**
**Priority:** High | **Type:** Functional - Calculations

**Objective:** Verify order summary displays correct prices and subtotal

**Preconditions:**
- Logged in as `standard_user`
- Cart is empty

**Test Steps:**
1. On `/inventory`, note the price of "Workshop Backpack" (should be $29.99)
2. Note the price of "Mechanical Keyboard" (should be $89.50)
3. Add both items to cart
4. Proceed to `/checkout`
5. Verify order summary section displays:
   - "Workshop Backpack" with price $29.99
   - "Mechanical Keyboard" with price $89.50
6. Verify subtotal displays $119.49
7. Calculate manually: $29.99 + $89.50 = $119.49
8. Confirm displayed subtotal matches manual calculation

**Expected Result:**
- Each item displays correct individual price
- Subtotal is mathematically correct
- No rounding errors or incorrect calculations

**Success Criteria:** FR-9

---

### **Scenario 11: Navigation - Cart Link Accessibility**
**Priority:** Medium | **Type:** Functional - Navigation

**Objective:** Verify Cart link is accessible from all relevant pages

**Preconditions:**
- Logged in as `standard_user`

**Test Steps:**
1. On `/inventory`, verify Cart link is visible in header
2. Click Cart link, verify navigation to `/cart`
3. Return to `/inventory`
4. Add an item to cart
5. From `/inventory`, click Cart link again
6. Verify navigation to `/cart` with item present

**Expected Result:**
- Cart link is consistently visible in header
- Link navigates to `/cart` from any page
- Cart state is maintained

**Success Criteria:** FR-4

---

### **Scenario 12: Session Persistence - Cart Across Pages**
**Priority:** Medium | **Type:** Functional - State Management

**Objective:** Verify cart contents persist across navigation

**Preconditions:**
- Logged in as `standard_user`
- Cart is empty

**Test Steps:**
1. On `/inventory`, add "Workshop Backpack" to cart
2. Navigate to `/cart`
3. Verify item is present
4. Navigate back to `/inventory`
5. Verify cart badge still shows "1"
6. Add another item
7. Verify badge shows "2"
8. Navigate to `/cart`
9. Verify both items are present

**Expected Result:**
- Cart contents persist across page navigation
- Badge count remains accurate
- No items are lost during navigation

---

### **Scenario 13: Form Validation - Whitespace Handling**
**Priority:** Medium | **Type:** Edge Case - Validation

**Objective:** Verify checkout form handles whitespace-only input appropriately

**Preconditions:**
- Logged in as `standard_user`
- At least one item in cart
- On `/checkout` page

**Test Steps:**
1. Enter First Name: `   ` (spaces only)
2. Enter Last Name: `   ` (spaces only)
3. Enter ZIP: `   ` (spaces only)
4. Click "Place order"
5. Observe validation behavior

**Expected Result:**
- System should treat whitespace-only input as empty
- Validation errors should appear for all fields
- Order should not be placed

---

### **Scenario 14: Checkout Flow - Back Navigation Recovery**
**Priority:** Medium | **Type:** Functional - Navigation

**Objective:** Verify user can navigate back and complete checkout after returning

**Preconditions:**
- Logged in as `standard_user`
- Items in cart
- On `/checkout` page

**Test Steps:**
1. Fill in First Name: `Ada`
2. Fill in Last Name: `Lovelace`
3. Fill in ZIP: `12345`
4. Use browser back button to return to `/cart`
5. Verify items still in cart
6. Click "Checkout" again
7. Verify form state (may be empty or retained based on design)
8. Re-fill form if necessary
9. Click "Place order"
10. Verify successful completion

**Expected Result:**
- Cart state persists after back navigation
- User can successfully complete checkout
- No data corruption or loss

---

### **Scenario 15: Multiple Product Catalog Coverage**
**Priority:** Low | **Type:** Exploratory

**Objective:** Verify checkout works with all available products in catalog

**Preconditions:**
- Logged in as `standard_user`
- Cart is empty

**Test Steps:**
1. On `/inventory`, identify all products beyond p-001 and p-002
2. For each product:
   - Note product name and price
   - Add to cart
   - Verify cart badge increments
3. Proceed to `/cart`
4. Verify all products are listed
5. Proceed to `/checkout`
6. Verify order summary lists all products with correct prices
7. Calculate expected subtotal manually
8. Verify displayed subtotal matches calculation
9. Complete checkout with valid shipping info
10. Verify successful order completion

**Expected Result:**
- System handles 6+ products in cart
- All products display correctly in summary
- Subtotal calculation is accurate for all items
- Order completes successfully

---

## Test Data

### Valid User Credentials
- Username: `standard_user`
- Password: `workshop123`

### Known Products
| Product ID | Name | Price | Test ID |
|------------|------|-------|---------|
| p-001 | Workshop Backpack | $29.99 | `add-p-001` |
| p-002 | Mechanical Keyboard | $89.50 | `add-p-002` |
| (others) | To be discovered via inventory exploration | Varies | Varies |

### Valid Shipping Data
- First Name: Ada, Grace, Alan, Margaret
- Last Name: Lovelace, Hopper, Turing, Hamilton
- ZIP: 00001, 12345, 54321, 90210, 10001

### Invalid Shipping Data
- Empty strings
- Whitespace-only strings

---

## Element Locators Reference

**Key Elements (using data-test attributes):**
- Login: `username`, `password`, `login-submit`
- Product Add Buttons: `add-p-001`, `add-p-002`, etc.
- Checkout Form: `firstName`, `lastName`, `zip`
- Actions: `place-order`
- Cart Badge: (in header, implementation detail)
- Cart Link: (in header)
- Checkout Button: (on cart page)

---

## Coverage Matrix

### User Story Coverage
| User Story | Scenarios | Priority |
|------------|-----------|----------|
| US-1 (Add to cart + badge) | 1, 2, 3 | High |
| US-2 (Cart review) | 1, 2, 4, 12 | High |
| US-3 (Checkout + summary) | 1, 2, 10 | High |
| US-4 (Order confirmation) | 1, 2 | High |
| US-5 (Validation) | 5, 6, 7, 8, 13 | High |

### Functional Requirements Coverage
| Functional Req | Scenarios | Priority |
|----------------|-----------|----------|
| FR-1, FR-2, FR-3 | 1, 2, 3 | High |
| FR-4, FR-5, FR-6 | 4, 11, 12 | High |
| FR-7, FR-8, FR-9 | 1, 2, 10 | High |
| FR-10, FR-11 | 1, 2 | High |

### Validation Rules Coverage
| Validation Rule | Scenarios | Priority |
|-----------------|-----------|----------|
| VR-1 (First name) | 5, 8, 13 | High |
| VR-2 (Last name) | 6, 8, 13 | High |
| VR-3 (ZIP) | 7, 8, 13 | High |
| VR-4 (No navigation) | 5, 6, 7, 8 | High |

---

## Test Execution Notes

**Execution Order:** Scenarios are independent and can run in any order

**Test Data Management:** Each test should start with a fresh session and empty cart

**Browser Support:** Primary testing on Chromium; expand to Firefox and WebKit per project config

**Authentication:** All tests requiring logged-in state should login as part of the test steps

**Assertions:** Use web-first assertions; verify URLs, visible text, element states

**Locators:** Prefer `getByRole` → `getByLabel` → `getByTestId`; avoid CSS/XPath

---

## Risks & Assumptions

### Assumptions
- Application is available at https://playwright-workshop.pages.dev
- Standard_user account functions correctly
- Cart storage uses localStorage
- All required elements have data-test attributes

### Risks
- Network latency may affect test reliability
- localStorage clearing between tests is critical for isolation
- Product catalog may change, affecting scenario 15
- Checkout button on empty cart behavior is not specified

---

## Out of Scope

- Payment processing (not in requirement)
- Tax calculations (not in requirement)
- Shipping cost calculations (not in requirement)
- Order history review (not in requirement)
- Multi-user scenarios (requirement focuses on single shopper)
- Problem user accounts (`locked_out_user`, `problem_user`, `glitch_user`)
- Performance testing
- Accessibility testing
- Cross-browser compatibility (though config supports it)
- Mobile responsive testing

---

**Test Plan Summary**
- **Total Scenarios:** 15
- **High Priority:** 11
- **Medium Priority:** 3
- **Low Priority:** 1
- **Coverage:** Happy paths, negative validation, edge cases, navigation flows
- **Requirements Traceability:** All User Stories (US-1 to US-5), Functional Requirements (FR-1 to FR-11), and Validation Rules (VR-1 to VR-4) covered

This test plan provides comprehensive coverage of the Guest Checkout Flow with emphasis on functional correctness, validation robustness, and user experience across the complete journey from inventory to order confirmation.
```

You can save this to a file like `test-plans/guest-checkout-test-plan.md`. Would you like me to enable editing tools so I can create the file for you, or would you prefer to copy this content and save it manually?