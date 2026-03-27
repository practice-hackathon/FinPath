# Bug Audit — Original Code vs Fixed Code

## CRITICAL BUGS (would break the app)

### BUG 1: Roadmap API ignores all user inputs
**File:** /app/api/roadmap/route.ts
**Original:**
```ts
const prompt = `Create a 5 step financial literacy roadmap. Return JSON array: [{ "title": "...", "lesson": "..." }]`;
// age, income, goal, level are destructured but NEVER used in prompt
```
**Impact:** Every user gets the same generic roadmap. Kills Relevancy + Innovation scores.
**Fix:** Inject all 4 user variables into the prompt with explicit personalization instructions.

### BUG 2: localStorage stores raw string, JSON.parse breaks
**File:** /app/onboarding/page.tsx
**Original:**
```ts
localStorage.setItem("roadmap", data.roadmap); // data.roadmap is a string
// Dashboard then does: JSON.parse(localStorage.getItem("roadmap"))
// If Claude returns ```json ... ``` markdown fences → JSON.parse THROWS
```
**Impact:** Dashboard silently breaks, roadmap never renders.
**Fix:** Strip markdown fences before storing. Validate array shape before accepting.

### BUG 3: JWT has no expiry
**File:** /app/api/login/route.ts
**Original:**
```ts
jwt.sign({ email }, process.env.JWT_SECRET!) // no expiresIn option
```
**Impact:** Tokens never expire. Security vulnerability.
**Fix:** Add `{ expiresIn: "7d" }` as third argument.

### BUG 4: Login never checks if roadmap exists before routing
**File:** /app/login/page.tsx
**Original:**
```ts
router.push("/onboarding"); // always goes to onboarding even if user has a roadmap
```
**Impact:** Returning users lose their roadmap progress on every login.
**Fix:** Check localStorage for existing roadmap; route to /dashboard if present.

### BUG 5: Simulation hardcodes one scenario with made-up data
**File:** /app/simulation/page.tsx
**Original:** Only one scenario. Score changes are arbitrary (+10, -15, +20).
**Impact:** No replayability. Judges see a one-trick feature.
**Fix:** Multiple scenarios, realistic outcome data, proper consequence explanations.

### BUG 6: Outdated Claude model string
**File:** /app/api/chat/route.ts and /app/api/roadmap/route.ts
**Original:** `model: "claude-3-haiku-20240307"` — deprecated
**Fix:** `model: "claude-haiku-4-5-20251001"`

### BUG 7: AI Coach has no system prompt and no user context
**File:** /app/api/chat/route.ts
**Original:**
```ts
messages: [{ role: "user", content: message }]
// No system prompt. Claude has no idea it's a finance coach.
// No user context (age, goal, level) passed in.
```
**Impact:** Generic AI responses, not personalized coaching.
**Fix:** Add system prompt with user profile context.

### BUG 8: Signup never validates passwords match
**File:** /app/signup/page.tsx
**Original:** No validation at all. Any input submits.
**Impact:** Users create accounts with empty passwords or mismatched entries.
**Fix:** Validate email format, password length, password confirmation.

### BUG 9: API routes don't validate request bodies
**File:** All /app/api/*.ts
**Original:** No null checks on destructured request body.
**Impact:** Crashes with 500 errors on empty/malformed requests.
**Fix:** Add validation and proper error responses.

### BUG 10: No Content-Type header on fetch calls
**File:** All client-side fetch calls
**Original:**
```ts
await fetch("/api/signup", { method: "POST", body: JSON.stringify({...}) })
// Missing: headers: { "Content-Type": "application/json" }
```
**Impact:** Express/Next.js may not parse body correctly.
**Fix:** Add Content-Type header to all POST requests.

## VERDICT: 10 bugs found. 6 are critical (would break demo). All fixed below.
