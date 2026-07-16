# Test Cases

## TC-001 - Addition

**Precondition:** Calculator application is open.

**Steps:**
1. Enter 10
2. Click +
3. Enter 20
4. Click =

**Expected Result:** 30 should be displayed.

**Actual Result:** 30 displayed.

**Status:** Pass

---

## TC-002 - Subtraction

**Precondition:** Calculator application is open.

**Steps:**
1. Enter 50
2. Click -
3. Enter 20
4. Click =

**Expected Result:** 30 should be displayed.

**Actual Result:** 30 displayed.

**Status:** Pass

---

## TC-003 - Multiplication

**Precondition:** Calculator application is open.

**Steps:**
1. Enter 8
2. Click ×
3. Enter 5
4. Click =

**Expected Result:** 40 should be displayed.

**Actual Result:** 40 displayed.

**Status:** Pass

---

## TC-004 - Division

**Precondition:** Calculator application is open.

**Steps:**
1. Enter 20
2. Click ÷
3. Enter 4
4. Click =

**Expected Result:** 5 should be displayed.

**Actual Result:** 5 displayed.

**Status:** Pass

---

## TC-005 - Division by Zero

**Precondition:** Calculator application is open.

**Steps:**
1. Enter 10
2. Click ÷
3. Enter 0
4. Click =

**Expected Result:** Error message should be displayed.

**Actual Result:** Infinity displayed.

**Status:** Fail

---

## TC-006 - Verify Addition with Decimal Numbers

**Precondition:** Calculator is open.

**Steps:**
1. Enter 10.5
2. Click +
3. Enter 5.5
4. Click =

**Expected Result:** 16 should be displayed.

**Actual Result:** 16 displayed.

**Status:** Pass

---

## TC-007 - Verify Subtraction with Negative Result

**Precondition:** Calculator is open.

**Steps:**
1. Enter 10
2. Click -
3. Enter 20
4. Click =

**Expected Result:** -10 should be displayed.

**Actual Result:** -10 displayed.

**Status:** Pass

---

## TC-008 - Verify Multiplication by Zero

**Precondition:** Calculator is open.

**Steps:**
1. Enter 25
2. Click ×
3. Enter 0
4. Click =

**Expected Result:** 0 should be displayed.

**Actual Result:** 0 displayed.

**Status:** Pass

---

## TC-009 - Verify Zero Division

**Precondition:** Calculator is open.

**Steps:**
1. Enter 0
2. Click ÷
3. Enter 5
4. Click =

**Expected Result:** 0 should be displayed.

**Actual Result:** 0 displayed.

**Status:** Pass

---

## TC-010 - Verify Percentage

**Expected Result:** Percentage should be calculated correctly.

**Status:** Pass

---

## TC-011 - Verify Clear Button (CE)

**Expected Result:** Display should reset to 0.

**Status:** Pass

---

## TC-012 - Verify Backspace Button

**Expected Result:** Last digit should be removed.

**Status:** Pass

---

## TC-013 - Verify Multiple Digit Addition

**Expected Result:** Correct result should be displayed.

**Status:** Pass

---

## TC-014 - Verify Large Number Multiplication

**Expected Result:** Correct result should be displayed.

**Status:** Pass

---

## TC-015 - Verify Decimal Division

**Expected Result:** Correct decimal result should be displayed.

**Status:** Pass

---

## TC-016 - Verify Consecutive Calculations

**Expected Result:** Calculator should continue calculations correctly.

**Status:** Pass

---

## TC-017 - Verify Leading Zeros

**Expected Result:** Leading zeros should not affect calculation.

**Status:** Pass

---

## TC-018 - Verify Multiple Decimal Points

**Expected Result:** Calculator should reject multiple decimal points.

**Actual Result:** Accepted multiple decimal points.

**Status:** Fail

---

## TC-019 - Verify Empty Input

**Expected Result:** No calculation should occur.

**Status:** Pass

---

## TC-020 - Verify Equal Button Without Expression

**Expected Result:** Display should remain unchanged.

**Status:** Pass

---

## TC-021 - Verify Multiple Operators

**Expected Result:** Calculator should reject invalid operator sequence.

**Actual Result:** Invalid sequence accepted.

**Status:** Fail

---

## TC-022 - Verify Negative Number Addition

**Expected Result:** Correct result should be displayed.

**Status:** Pass

---

## TC-023 - Verify Negative Number Multiplication

**Expected Result:** Correct result should be displayed.

**Status:** Pass

---

## TC-024 - Verify Decimal Addition

**Expected Result:** Correct decimal result should be displayed.

**Status:** Pass

---

## TC-025 - Verify Decimal Multiplication

**Expected Result:** Correct decimal result should be displayed.

**Status:** Pass

---

## TC-026 - Verify Repeated Equal Button

**Expected Result:** Calculator should behave correctly.

**Status:** Pass

---

## TC-027 - Verify Long Number Input

**Expected Result:** Calculator should accept long numeric input.

**Status:** Pass

---

## TC-028 - Verify Invalid Character Input

**Expected Result:** Calculator should reject alphabets/special characters.

**Status:** Pass

---

## TC-029 - Verify BODMAS Expression

**Expected Result:** Expression should follow operator precedence.

**Status:** Pass

---

## TC-030 - Verify Calculator on Refresh

**Expected Result:** Calculator should reset to default state.

**Status:** Pass