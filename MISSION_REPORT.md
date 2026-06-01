# 武者修行 · MISSION CONTROL — Build Report & Link Work-Order

A summer study tracker (Next.js + TypeScript + Tailwind, sumi-e dark theme). One dashboard,
**7 missions**, day-by-day plan, progress + gamification, video links with per-topic timestamps.

- **398 items · ~419 hours of work** · starts **Jun 1, 2026** · finish-first pace (≈6h/day → ~Aug 9).
- Local app: `npm run start` → http://localhost:3000.

---

## 1. What's in the mission (current structure)

| # | Mission | Icon | Items | Est. hours | Span | Notes |
|---|---|---|---|---|---|---|
| 剣 | **Algorithms** | sword | 255 | **175 h** | Wk 1–10 | The 255-LeetCode climb. Every problem LC-linked. *(concept-primer videos removed)* |
| 機 | **Backend** | machine | 37 | 30 h | Wk 1–7 | freeCodeCamp Node+Express course (26 videos, **fully timestamped**) + 11 build labs. |
| 蔵 | **Databases** | vault | 29 | 35 h | Wk 5–9 | SQL (PostgreSQL course, 5 videos timestamped) · joins/normalization/Mongo · GfG SQL. |
| 数 | **Math III** | numbers | 27 | 54 h | Wk 1–8 | 3B1B + MIT 18.06 (LA) + MIT 18.02 (multivariable calc) + practice. |
| 礎 | **Core CS** | foundation | 29 | 58 h | Wk 5–10 | System Design · OS · Networks · LLD + **GeeksforGeeks theory/interview prep**. |
| 牛 | **LazyBull** | ox | 11 | 30 h | Wk 3–10 | Capstone: options-pricing + paper-trading app (Black-Scholes, Greeks, deploy). |
| 究 | **Beyond** | inquiry | 10 | 37 h | Wk 9–10 | Karpathy Zero-to-Hero + Stanford CS109 (stretch). |

Each mission splits into **Learn** (videos) + **Practice** (problems/labs); LazyBull uses **Build** (milestones) + **Learn-on-demand**.

### What was added/changed this build
- Grew a single 255-problem LeetCode tracker into the 7-mission **Mission Control**.
- **Backend** rebuilt to mirror the freeCodeCamp Node+Express course chapter-by-chapter, **all 26 lessons timestamped**.
- **DBMS SQL Foundations** timestamped to the freeCodeCamp PostgreSQL course (`c2M-rlkkT5o`).
- Added **Core CS** (System Design / OS / Networks / LLD) — the interview + exam bedrock.
- Added **GeeksforGeeks** practice (OS/DBMS/CN notes+MCQs, OOP/SysD interview Qs, SDE sheet; GfG SQL in DBMS).
- Removed Algorithms "concept videos" and the Backend "Capstone Extras" stub section.
- **Effort model made honest**: every lecture-block / lab / milestone now carries a realistic duration (a MIT lecture ≈ 50 min × N; Karpathy video ≈ 2 h; building the capstone = real hours). Total rose 279 h → **419 h** and the time split is now fair (Algorithms 42%, not 63%).
- **Finish-first day-by-day plan**, dark sumi theme, Musashi parallax intro, dry-run report (`dryrun/report.png`).

### Dry-run — time to finish (419 h total)
| Pace | Finish | | Pace | Finish |
|---|---|---|---|---|
| 3 h/day | Oct 18 | | 6 h/day | **Aug 9** |
| 4 h/day | Sep 13 | | 7 h/day | Jul 30 |
| 5 h/day | Aug 23 | | 8 h/day | Jul 23 |

---

## 2. Video link status

| Mission | Videos | ✅ linked+timestamped | ⚠ need work |
|---|---|---|---|
| Backend | 26 | 26 | 0 |
| Databases | 18 | 5 | **13** |
| Math III | 19 | 0 | **19** |
| Core CS | 16 | 2 *(System Design Primer + refactoring.guru, doc links)* | **14** |
| LazyBull | 4 | 0 | **4** |
| Beyond | 6 | 0 | **6** |
| **Total** | **89** | **38** | **56** |

---

## 3. ⭐ PERPLEXITY WORK ORDER — find these 56 video links + timestamps

**Goal:** for each item below, return the **YouTube video URL** and a **start timestamp** (`mm:ss` or `h:mm:ss`) for that exact sub-topic.

**Three kinds of task:**
- 🟡 **PLAYLIST** — item points at a playlist. Find the *specific video* (and timestamp) that covers this sub-topic.
- 🔵 **NEEDS TIMESTAMP** — the exact video is already known (shown). Just find the `mm:ss` where this sub-topic starts.
- 🔴 **NEEDS LINK** — no video yet. Find the best single video from the suggested source + the timestamp.

**Return format (one row per item, so it can be batch-applied):**
```
item_id | https://youtube.com/watch?v=VIDEO_ID | mm:ss
```
⚠️ Only give **real** timestamps from the actual video description/chapters — do not guess. If unsure, leave the timestamp blank (link alone is still useful).

---

### 蔵 Databases — 13
**Joins (source: CS50 SQL playlist — 🟡 find specific videos):**
- `db-l-06` Data modeling — entities, attributes, keys
- `db-l-07` Joins (inner/left/right)
- `db-l-08` Joins (self/cross/full), non-equi

**Subqueries / Normalization / Tuning (source: Neso Academy DBMS — 🔴 need links):**
- `db-l-09` Non-correlated subqueries
- `db-l-10` Correlated subqueries, EXISTS / NOT EXISTS
- `db-l-11` CTEs, views
- `db-l-12` Normalization (anomalies, 1NF–BCNF)
- `db-l-13` Transactions & ACID
- `db-l-14` Indexing & query optimization

**MongoDB (source: a freeCodeCamp MongoDB full course — 🔴 need links; ideally one video, timestamp the 4 topics):**
- `db-l-15` MongoDB intro — BSON, collections, CRUD
- `db-l-16` Mongo operators, embed vs reference
- `db-l-17` Schema best practices
- `db-l-18` Aggregation pipelines, $lookup

### 数 Math III — 19
**🟡 PLAYLIST — find the specific lecture(s):**
- `ma-l-01` 3B1B Essence of LA ch.1–4  → playlist `PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab`
- `ma-l-02` MIT 18.06 lectures 1–3  → playlist `PLE7DDD91010BC51F8`
- `ma-l-03` MIT 18.06 lectures 4–7 (elimination, rank/nullity)
- `ma-l-04` 3B1B ch.3–13 (span, basis, transforms)
- `ma-l-05` MIT 18.06 lectures 9–11 (subspaces, independence)
- `ma-l-06` MIT 18.06 lecture 21 (change of basis)
- `ma-l-08` MIT 18.06 lectures 21–22 (eigen, diagonalization)
- `ma-l-09` MIT 18.06 lectures 15–16 (inner product, projections)
- `ma-l-11` 3B1B Essence of Calculus ch.1–5  → playlist `PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr`
- `ma-l-12` MIT 18.02 derivatives, extrema, concavity  → playlist `PL4C4C8A7D06566F38`
- `ma-l-13` MIT 18.02 partials, total differential, chain rule
- `ma-l-14` MIT 18.02 parametric, contours, vector fields
- `ma-l-15` MIT 18.02 directional derivatives, Hessian
- `ma-l-16` MIT 18.02 multivariable extrema (2nd-deriv test)
- `ma-l-19` MIT 18.02 Lagrange multipliers

**🔵 NEEDS TIMESTAMP (video known):**
- `ma-l-07` 3B1B ch.14 (eigenvectors) → `https://youtube.com/watch?v=PFDu9oVAE-g`
- `ma-l-10` StatQuest — PCA → `https://youtube.com/watch?v=FgakZw6K1QQ`

**🔴 NEEDS LINK:**
- `ma-l-17` Gradients & gradient descent (3B1B / 18.02)
- `ma-l-18` ML-optimization connections

### 礎 Core CS — 14 (all 🔴 NEEDS LINK)
**System Design (source: ByteByteGo / Gaurav Sen):**
- `cs-l-01` Scalability — latency, throughput, availability
- `cs-l-02` Caching, CDNs & load balancing
- `cs-l-03` SQL vs NoSQL, sharding, replication, CAP
- `cs-l-04` Message queues, pub/sub & rate limiting

**Operating Systems (source: Neso Academy / Gate Smashers OS):**
- `cs-l-06` Processes, threads & context switching
- `cs-l-07` CPU scheduling algorithms
- `cs-l-08` Memory — virtual memory, paging, segmentation
- `cs-l-09` Concurrency — mutex, semaphore, deadlock
- `cs-l-10` File systems & I/O

**Computer Networks (source: Neso Academy / Gate Smashers CN):**
- `cs-l-11` OSI & TCP/IP models
- `cs-l-12` TCP vs UDP, sockets & the 3-way handshake
- `cs-l-13` HTTP/HTTPS, DNS & TLS
- `cs-l-14` Routing, NAT & CDNs

**LLD:**
- `cs-l-17` UML & class modeling
*(`cs-l-05` System Design Primer + `cs-l-15/16` refactoring.guru are already linked — leave them.)*

### 牛 LazyBull — 4 (🔴 on-demand, optional — short explainers)
- `lb-l-01` Options basics (calls / puts / spreads)
- `lb-l-02` Greeks intuition
- `lb-l-03` Black-Scholes derivation
- `lb-l-04` LLM API integration for the explanation feature

### 究 Beyond — 6
**🟡 PLAYLIST (Karpathy Zero-to-Hero `PLXYLzZ3XzIbi4lL43O6fIU_ojuZwBO6vi` — find each video):**
- `by-l-01` micrograd — building backprop
- `by-l-03` makemore — batchnorm / wavenet
- `by-l-04` Let's build GPT

**🔵 NEEDS TIMESTAMP (video known):**
- `by-l-02` makemore — bigram & MLP → `https://youtube.com/watch?v=PaCmpygFfXo`

**🟡 PLAYLIST (Stanford CS109 `PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg`):**
- `by-l-05` CS109 — probability foundations (find lecture)
- `by-l-06` CS109 — distributions, inference (find lecture)

---

## 4. How to apply what Perplexity returns
Paste the returned `item_id | url | timestamp` rows back here. Each maps directly to a data item:
`urls.primary = <url>` and `startSeconds = <timestamp→seconds>`. The ▶ button then opens the video at the exact moment, and the time pill shows on the card.

*(Backend's 26 videos and DBMS's 5 SQL videos are already done — use them as the reference pattern.)*
