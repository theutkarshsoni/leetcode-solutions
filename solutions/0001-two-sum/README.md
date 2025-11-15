# 0001 – Two Sum

- **Link:** https://leetcode.com/problems/two-sum/
- **Difficulty:** Easy
- **Tags:** array, hash-map
- **Date:** 2025-11-15

---

## Problem Summary (in my own words)

Given an array of integers `nums`, find **two different indices** such that:
`nums[i] + nums[j] == target`

Exactly **one valid pair** exists.

Return indices in any order.

---

## Approaches Considered

### 1️⃣ Brute Force (Nested loops)

- Check every pair (`i`, `j`)
- **Time complexity:** O(n²)
- **Space complexity:** O(1)
- Simple but too slow for large inputs

### 2️⃣ Hash Map (Optimized) – Final Approach

- Store previously seen number → index
- For each number `x`, check if `target - x` exists in map
- If yes → return indices
- **Time complexity:** O(n)
- **Space complexity:** O(n)

---

## Edge Cases

- Minimum length: `nums.length == 2`
- Negative numbers allowed
- Large integer values allowed
- Only one valid solution guaranteed

---

## Key Learnings

- Hash maps turn lookup into O(1) → major performance upgrade
- Avoid nested loops when relationships can be pre-indexed
- Remember to check map before inserting current value