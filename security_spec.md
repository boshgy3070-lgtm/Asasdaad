# Security Specification — رحلة المهارات الرقمية

## Data Invariants
1. No PII (emails, phones, full legal names) is stored in `game_groups` or `stage_answers`; only group nicknames and class codes (`2م / أ`, `2م / ب`, `2م / ج`) are stored.
2. Every `className` MUST belong to the allowlist `['2م / أ', '2م / ب', '2م / ج']`.
3. Every `groupId` and `stageId` MUST match `^[a-zA-Z0-9_\-]+$` and be `<= 128` chars.
4. `totalScore` is bounded `0..2000`; `totalCorrect` and `totalAnswered` are bounded `0..120`; `completedStages` is a list of size `<= 8`.
5. `stage_answers/{stageId}` MUST reference an existing parent document in `game_groups/{groupId}`, and `stageId` must match `stage-1` through `stage-8`.
6. Deleting groups or resetting class results is restricted strictly to verified Admin (`email_verified == true` for `asab333asab@gmail.com` or doc in `/admins/{uid}`).
7. Timestamps (`createdAt`, `updatedAt`) MUST equal `request.time`. `createdAt` and `className` are immutable after creation.
8. Unknown/shadow fields are rejected via `keys().hasAll(...)` and `keys().hasOnly(...)` on create, and `affectedKeys().hasOnly(...)` on update.

## Dirty Dozen Payloads (All Rejected by Rules)
1. Shadow field on create: `{ ..., isAdmin: true }` → rejected by `hasOnly`.
2. Invalid class section: `{ ..., className: "3م / أ" }` → rejected by class allowlist.
3. Score overflow: `{ ..., totalScore: 999999 }` → rejected by numeric bound `<= 2000`.
4. Oversized group name: `{ ..., groupName: "A".repeat(200) }` → rejected by `size() <= 60`.
5. Forged client timestamp: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` → rejected by `== request.time`.
6. ID poisoning: `groupId = "bad$id/../../../"` → rejected by `isValidId`.
7. Unbounded `completedStages`: 9+ stage IDs → rejected by `size() <= 8`.
8. Mutating `className` on update → rejected by immutability guard.
9. Mutating `createdAt` on update → rejected by immutability guard.
10. Orphaned `stage_answers` without parent `game_groups` doc → rejected by `exists(...)`.
11. Unauthenticated delete of `game_groups/{groupId}` → rejected by `isAdmin()`.
12. Unverified email spoofing `asab333asab@gmail.com` with `email_verified: false` → rejected by `email_verified == true`.
