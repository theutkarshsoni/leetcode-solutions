# 0002 – Add Two Numbers

- **Link:** https://leetcode.com/problems/add-two-numbers/
- **Difficulty:** Medium
- **Tags:** linked-list, math, simulation
- **Date:** 2025-11-16

---

## Problem Summary (in my own words)

Two non-empty linked lists represent two non-negative integers.  
Digits are stored in **reverse order** (1's place at the head).  
Each node has a single digit `0–9`.

Add the two numbers and return the sum as a **linked list** in the same reverse-order format.

- No leading zeros, except for the number `0` itself.

Example:  
`[2,4,3]` → 342  
`[5,6,4]` → 465  
Sum = 807 → `[7,0,8]`

---

## Approaches Considered

### 1️⃣ Convert to integer, add, then rebuild list

**Idea**

- Traverse `l1`, build integer `sum1` using place values
- Traverse `l2`, build integer `sum2`
- `total = sum1 + sum2`
- Build a new list from `total` with repeated `% 10` and `// 10`

**Complexity**

- Time: O(n) (three passes over up to `n` digits)
- Space: O(1) auxiliary, O(n) including output

**Pitfall**

- ✅ Works in Python (big integers are supported)
- ⚠️ Unsafe in TypeScript/JavaScript:
  - `number` cannot represent very large integers exactly (only up to ~10^15)
  - Lists can represent numbers with up to 100 digits → precision issues

---

### 2️⃣ Digit-by-digit with carry (final approach)

**Idea**

- Use two pointers on `l1` and `l2`
- Maintain a `carry` (0 or 1, sometimes up to 9)
- At each step:
  - `x = value from l1 (or 0)`
  - `y = value from l2 (or 0)`
  - `total = x + y + carry`
  - New digit = `total % 10`
  - New carry = `total // 10`
- Create a new node with `digit` and append to result list
- Move both pointers forward until both are `None` and `carry == 0`

**Why it’s better**

- Never builds the full integer → safe in all languages
- Handles different list lengths naturally
- Matches how we do addition by hand

**Complexity**

- Time: O(n) — single pass over the digits
- Space: O(1) auxiliary, O(n) including the result list