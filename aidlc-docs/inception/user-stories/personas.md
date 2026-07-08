# Flappy Kiro — User Personas

## Persona 1: The Casual Player

| Attribute | Detail |
|---|---|
| **Name** | Casey |
| **Role** | Casual gamer visiting a friend's link or portfolio |
| **Goal** | Have a quick, entertaining game session in the browser with no setup |
| **Motivation** | Fun, instant gratification, see how far they can get |
| **Technical level** | Non-technical — uses a keyboard and browser, nothing more |
| **Context of use** | Desktop or laptop browser, a few minutes to spare |
| **Pain points** | Confusing controls, unclear game state, no feedback on score or progress |
| **Success looks like** | Lands on the page, understands what to do immediately, plays several rounds, shares with a friend |

**Relevant stories**: US-01 (Start Screen), US-02 (Ghosty Movement), US-03 (Wall Navigation), US-04 (Collision & Game Over), US-05 (Scoring), US-07 (Audio), US-08 (Game Over Screen), US-09 (Responsive Layout)

---

## Persona 2: The Returning Player

| Attribute | Detail |
|---|---|
| **Name** | Riley |
| **Role** | Someone who has played Flappy Kiro before and comes back to beat their score |
| **Goal** | Improve personal best score within the current session |
| **Motivation** | Competition with self, mastery, seeing difficulty increase as they improve |
| **Technical level** | Non-technical to moderate — familiar with the game mechanics |
| **Context of use** | Desktop browser, intentional dedicated play session |
| **Pain points** | No sense of progress, difficulty never changes, no memory of previous best |
| **Success looks like** | Sees session high score displayed, notices difficulty increasing, restarts quickly after game over to try again |

**Relevant stories**: US-05 (Scoring), US-06 (Session High Score), US-06b (Progressive Difficulty), US-08 (Game Over Screen with score summary)

---

## Persona 3: The Developer / Reviewer

| Attribute | Detail |
|---|---|
| **Name** | Morgan |
| **Role** | Recruiter, hiring manager, or fellow developer evaluating the project technically |
| **Goal** | Assess code quality, architecture decisions, and engineering practices |
| **Motivation** | Evaluate the candidate's skill level, attention to detail, and professional habits |
| **Technical level** | High — reviews source code, CI/CD pipeline, README, test coverage |
| **Context of use** | GitHub repository, live demo link, potentially cloning and running locally |
| **Pain points** | No README, no tests, unclear architecture, no deployment, magic numbers in code |
| **Success looks like** | Opens README and immediately understands the project; clicks live demo link; sees CI badge; reads clear architecture notes; finds well-structured TypeScript code with tests |

**Relevant stories**: US-10 (README & Documentation), US-11 (CI/CD Pipeline), US-12 (GitHub Pages Deployment)
