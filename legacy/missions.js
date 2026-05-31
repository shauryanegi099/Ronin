/* ============================================================
   MISSION CONTROL — mission data + summer schedule
   ------------------------------------------------------------
   data.js (window.ROADMAP) stays the verified source for the 255
   Algorithms problems. This file holds everything else and is
   assembled with ROADMAP into one generic model by app.js.

     Mission { id, name, tagline, icon, accent, weekRange, tracks:[Track] }
     Track   { id, kind:"learn"|"practice"|"build", name, sections:[Section] }
     Section { id, name, note, targetWeek, items:[Item] }
     Item    { id, title, type:"video"|"problem"|"lab"|"milestone",
               duration?, difficulty?, source, urls:{primary,alt},
               targetWeek?, subtasks?:[{id,title}] }

   urls.primary left "" => row shows an editable "+ add link" affordance.
   ============================================================ */
window.MISSION_DATA = {
  meta: {
    appName: "MISSION CONTROL",
    summerStart: "2026-06-01",
    targetDate: "2026-08-04",   // Sem-3 start (editable in-app); Aug 5–7 = buffer
    weeks: 10
  },

  /* DSA topic -> summer week (problems inherit their topic's week) */
  algoWeekMap: {
    "1A": 1, "1B": 1, "1C": 2, "1D": 2, "2A": 3, "2B": 3, "2C": 4, "3A": 4,
    "3B": 5, "3C": 5, "3F": 6, "3D": 6, "3E": 6, "4A": 7, "4B": 7,
    "5A": 8, "5B": 8, "5C": 8, "5D": 9, "5E": 9, "5F": 9, "5G": 9, "5H": 9,
    "6A": 9, "6B": 9, "6C": 10, "6D": 10, "6E": 10
  },

  /* ---------------- summer schedule (day-by-day agenda) ---------------- */
  schedule: {
    summerStart: "2026-06-01",
    targetDate: "2026-08-04",
    weeks: 10,
    dailyBudget: { dsa: "3h", math: "2.5h", build: "1.5h", dbms: "1h" },
    note: "~8 focused hrs · Sundays off. DSA morning (peak focus); Math deepest pre-study; Build = Node + LazyBull; DBMS Wk5–9.",
    releaseValve: {
      order: ["Drop the Karpathy stretch", "Drop DBMS depth (keep just SQL hands-on)", "Trim the DSA daily count"],
      never: "Never cut Math-III or the exam-critical topics."
    },
    weekMeta: [
      { week: 1,  range: "Jun 1–7",      title: "Ignition",                          checkpoint: "Build the daily rhythm" },
      { week: 2,  range: "Jun 8–14",     title: "Patterns + Vector Spaces",          checkpoint: "P1 complete · LA basics done" },
      { week: 3,  range: "Jun 15–21",    title: "Eigenvalues + Heaps",               checkpoint: "Eigen / diagonalization done" },
      { week: 4,  range: "Jun 22–28",    title: "PCA + Backtracking → Graphs",       checkpoint: "P2 complete · LA fully front-run" },
      { week: 5,  range: "Jun 29–Jul 5", title: "GRAPHS deep + Multivariable",       checkpoint: "Topo/DSU + partials underway", hard: true },
      { week: 6,  range: "Jul 6–12",     title: "Shortest Paths + Hessian/Optim.",   checkpoint: "P3 Graphs done · optimization done", hard: true },
      { week: 7,  range: "Jul 13–19",    title: "Trees/Tries + Gradient Descent",    checkpoint: "P4 done · grad-descent done · LazyBull auth done" },
      { week: 8,  range: "Jul 20–26",    title: "DP deep + Lagrange + Pricing",      checkpoint: "DP core · Math-III front-run · pricing engine", hard: true },
      { week: 9,  range: "Jul 27–Aug 2", title: "DP finish + Mongo + Integrate",     checkpoint: "DSA ~255 · LazyBull functional · DBMS pre-exposed" },
      { week: 10, range: "Aug 3–7",      title: "Consolidate + Ship + Sem-Prep",     checkpoint: "Deployed LazyBull · all 4 courses front-run" }
    ],
    days: {
      // ---- Week 1 ----
      "2026-06-01": { dsa: { topic: "Sliding Window", count: 5 }, math: "Matrices, vectors, multiplication (3B1B ch.1–2 + Strang L1)", build: "Node runtime, modules, process" },
      "2026-06-02": { dsa: { topic: "Sliding Window", count: 5 }, math: "Row transforms, inverse, determinant (Strang L2)", build: "fs module — sync read/write" },
      "2026-06-03": { dsa: { topic: "Sliding Window", count: 5 }, math: "Linear systems, Gaussian elimination (Strang L4–5)", build: "fs async + promises" },
      "2026-06-04": { dsa: { topic: "Prefix Sum", count: 5 }, math: "Echelon forms, rank, nullity (Strang L6)", build: "HTTP module basics" },
      "2026-06-05": { dsa: { topic: "Prefix Sum", count: 5 }, math: "Consistency of systems + practice (Strang L7)", build: "npm deep dive" },
      "2026-06-06": { dsa: { topic: "Prefix Sum / diff-array", count: 5 }, math: "Strang PSet 1 (catch-up)", build: "Catch-up + push to GitHub" },
      "2026-06-07": { rest: true },
      // ---- Week 2 ----
      "2026-06-08": { dsa: { topic: "Stack / monotonic", count: 5 }, math: "Vector spaces, span (3B1B ch.3–4)", build: "Express intro, first server" },
      "2026-06-09": { dsa: { topic: "Stack", count: 5 }, math: "Linear independence", build: "Routing (GET/POST)" },
      "2026-06-10": { dsa: { topic: "Stack", count: 4 }, math: "Basis, dimension", build: "Route params, query, body" },
      "2026-06-11": { dsa: { topic: "Stack", count: 4 }, math: "Linear transformations, matrix representation", build: "Serve JSON, status codes" },
      "2026-06-12": { dsa: { topic: "Two Pointers advanced", count: 5 }, math: "Change of basis (3B1B ch.9–13)", build: "Refactor into modules" },
      "2026-06-13": { dsa: { topic: "Two Pointers / matrix", count: 5 }, math: "LA practice set", build: "Catch-up" },
      "2026-06-14": { rest: true, note: "P1 complete" },
      // ---- Week 3 ----
      "2026-06-15": { dsa: { topic: "Heaps", count: 5 }, math: "Eigenvalues / eigenvectors — intro (Strang L21)", build: "Middleware concept (built-in/custom)" },
      "2026-06-16": { dsa: { topic: "Heaps", count: 5 }, math: "Characteristic polynomial, computing eigenvalues", build: "3rd-party middleware, order matters" },
      "2026-06-17": { dsa: { topic: "Heaps", count: 4 }, math: "Eigenvectors, eigenspaces", build: "REST API properties + versioning" },
      "2026-06-18": { dsa: { topic: "Greedy / Intervals", count: 5 }, math: "Similarity & diagonalization (Strang L22, 3B1B ch.14)", build: "LazyBull scaffold (Express + TS + structure)" },
      "2026-06-19": { dsa: { topic: "Intervals", count: 4 }, math: "Diagonalization applications + practice", build: "LazyBull route skeleton" },
      "2026-06-20": { dsa: { topic: "Greedy", count: 4 }, math: "Eigen hard practice set (exam-critical)", build: "Catch-up" },
      "2026-06-21": { rest: true },
      // ---- Week 4 ----
      "2026-06-22": { dsa: { topic: "Backtracking", count: 5 }, math: "Inner product, norm", build: "Prisma setup + connect DB" },
      "2026-06-23": { dsa: { topic: "Backtracking", count: 5 }, math: "Distance, orthogonality, projections", build: "Prisma CRUD basics" },
      "2026-06-24": { dsa: { topic: "Backtracking", count: 4 }, math: "PCA concept (eigen of covariance)", build: "LazyBull Prisma schema (users, portfolios)" },
      "2026-06-25": { dsa: { topic: "Graphs grid", count: 5 }, math: "PCA in Python (apply + StatQuest)", build: "Schema cont. (positions, trades)" },
      "2026-06-26": { dsa: { topic: "Graphs grid", count: 4 }, math: "Calc foundations — limits, continuity (3B1B Calc ch.1–3)", build: "CRUD on LazyBull models" },
      "2026-06-27": { dsa: { topic: "Graphs BFS", count: 4 }, math: "Differentiability + practice", build: "Catch-up" },
      "2026-06-28": { rest: true, note: "P2 complete; LA front-run complete" },
      // ---- Week 5 ----
      "2026-06-29": { dsa: { topic: "Topo sort", count: 4 }, math: "Derivatives / extrema (fast review)", dbms: "SQL DDL/DML, SELECT/WHERE" },
      "2026-06-30": { dsa: { topic: "Union-Find", count: 4 }, math: "Concavity, higher-order derivatives", dbms: "ORDER/LIMIT/DISTINCT, aggregates" },
      "2026-07-01": { dsa: { topic: "Union-Find", count: 3 }, math: "Multivariable functions, limits", build: "Prisma migrations + seeding" },
      "2026-07-02": { dsa: { topic: "Graphs (bipartite)", count: 3 }, math: "Partial derivatives", build: "Prisma relations" },
      "2026-07-03": { dsa: { topic: "Graphs", count: 4 }, math: "Total differential, chain rule", dbms: "String/date functions, CASE" },
      "2026-07-04": { dsa: { topic: "Graph upsolve", count: 3 }, math: "Multivariable practice", build: "Prisma transactions → LazyBull data layer" },
      "2026-07-05": { rest: true },
      // ---- Week 6 ----
      "2026-07-06": { dsa: { topic: "Dijkstra", count: 4 }, math: "Directional derivatives", build: "JWT structure + password hashing" },
      "2026-07-07": { dsa: { topic: "Bellman-Ford / 0-1 BFS", count: 3 }, math: "Gradient (intro)", build: "Register/login + protected routes" },
      "2026-07-08": { dsa: { topic: "MST", count: 3 }, math: "Hessian matrix", dbms: "Joins deep (self/cross/full, non-equi)" },
      "2026-07-09": { dsa: { topic: "Graphs (Eulerian/bridges)", count: 3 }, math: "Multivariable extrema (critical pts, 2nd-deriv test)", dbms: "Correlated subqueries (exam-heavy), EXISTS" },
      "2026-07-10": { dsa: { topic: "Graph upsolve (close P3)", count: 4 }, math: "Constrained optimization setup + practice", dbms: "CTEs, views" },
      "2026-07-11": { dsa: { topic: "P3 review", count: 3 }, math: "Optimization hard practice", build: "LazyBull auth wiring" },
      "2026-07-12": { rest: true, note: "P3 Graphs complete — weak spot closed" },
      // ---- Week 7 ----
      "2026-07-13": { dsa: { topic: "Trees", count: 5 }, math: "Gradient — deep", build: "Refresh tokens" },
      "2026-07-14": { dsa: { topic: "Trees", count: 5 }, math: "Gradient descent algorithm", build: "RBAC roles" },
      "2026-07-15": { dsa: { topic: "Trees", count: 4 }, math: "Gradient descent + ML connection (loss surfaces)", dbms: "Normalization 1NF–3NF" },
      "2026-07-16": { dsa: { topic: "Trees", count: 5 }, math: "Implement gradient descent in Python (linear regression)", dbms: "BCNF + anomalies" },
      "2026-07-17": { dsa: { topic: "Tries", count: 4 }, math: "Gradient practice + review", dbms: "Transactions / ACID" },
      "2026-07-18": { dsa: { topic: "Tries", count: 4 }, math: "Catch-up", build: "LazyBull auth complete + test" },
      "2026-07-19": { rest: true, note: "P4 complete" },
      // ---- Week 8 ----
      "2026-07-20": { dsa: { topic: "DP 1D", count: 4 }, math: "Lagrange multipliers — concept", build: "Event loop deep dive" },
      "2026-07-21": { dsa: { topic: "DP knapsack", count: 4 }, math: "Lagrange — equality constraints", build: "Error handling + custom error class" },
      "2026-07-22": { dsa: { topic: "DP", count: 3 }, math: "Lagrange examples + practice", build: "TypeScript intro" },
      "2026-07-23": { dsa: { topic: "DP stock series", count: 3 }, math: "Review all calculus", build: "LazyBull pricing — Black-Scholes" },
      "2026-07-24": { dsa: { topic: "DP", count: 4 }, math: "Math-III front-run COMPLETE — review hard topics", build: "Greeks (delta, gamma, theta, vega, rho)" },
      "2026-07-25": { dsa: { topic: "DP upsolve", count: 3 }, math: "Light", build: "Vectorize pricing with NumPy" },
      "2026-07-26": { rest: true },
      // ---- Week 9 ----
      "2026-07-27": { dsa: { topic: "DP grid/string", count: 4 }, stretch: "Karpathy — micrograd pt.1 (if green)", build: "Pricing endpoints" },
      "2026-07-28": { dsa: { topic: "DP", count: 4 }, stretch: "micrograd pt.2 (re-implement)", dbms: "MongoDB CRUD" },
      "2026-07-29": { dsa: { topic: "DP", count: 3 }, stretch: "Karpathy makemore intro", dbms: "Mongo operators, embed vs reference" },
      "2026-07-30": { dsa: { topic: "P6 Advanced DS", count: 4 }, build: "Simulated $100k env", dbms: "Aggregation + $lookup" },
      "2026-07-31": { dsa: { topic: "P6", count: 3 }, build: "AI-assisted explanations (LLM API)", dbms: "Mongo practice" },
      "2026-08-01": { dsa: { topic: "P6 math/number theory", count: 3 }, build: "Integrate + test LazyBull end-to-end" },
      "2026-08-02": { rest: true, note: "DP done; LazyBull functional" },
      // ---- Week 10 ----
      "2026-08-03": { dsa: { topic: "P6 CF-style/constructive", count: 4 }, math: "Review eigen + PCA", build: "LazyBull deploy (Vercel/Render, .env)" },
      "2026-08-04": { dsa: { topic: "Upsolve weakest topics", count: 4 }, math: "Review multivariable optimization + Lagrange", build: "Deploy polish" },
      "2026-08-05": { dsa: { topic: "Finish 255 + revise flagged", count: 4 }, math: "Review gradients / gradient descent", dbms: "Review normalization to BCNF" },
      "2026-08-06": { dsa: { topic: "Re-solve 3 hardest graph/DP", count: 3 }, dbms: "Review joins + correlated subqueries", build: "LazyBull AI-explanations polish" },
      "2026-08-07": { note: "Buffer / overflow — finish anything outstanding; write a short 'what I built this summer' note. Semester starts ahead." }
    }
  },

  /* ---------------- Algorithms LEARN track (concept primers) ---------------- */
  algoLearn: {
    sections: [
      {
        id: "algo-learn-primers", shortId: "LRN", name: "Concept Primers",
        note: "one short concept video per topic — watch before practicing the matching phase",
        items: [
          { id: "al-bigo",   title: "Complexity & Big-O",            type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 1 },
          { id: "al-quick",  title: "QuickSort",                     type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 1 },
          { id: "al-mono",   title: "Monotonic Stack",               type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 2 },
          { id: "al-heap",   title: "Heaps / Priority Queue",        type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 3 },
          { id: "al-greedy", title: "Greedy",                        type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 3 },
          { id: "al-back",   title: "Backtracking",                  type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 4 },
          { id: "al-graph",  title: "Graphs (DFS / BFS)",            type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 4 },
          { id: "al-topo",   title: "Topological Sort",              type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 5 },
          { id: "al-dij",    title: "Dijkstra & Bellman-Ford",       type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 6 },
          { id: "al-mst",    title: "Minimum Spanning Tree",         type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 6 },
          { id: "al-bst",    title: "BST",                           type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 7 },
          { id: "al-dp",     title: "DP (memoization → tabulation)", type: "video", source: "concept video", urls: { primary: "" }, targetWeek: 8 }
        ]
      }
    ]
  },

  /* ---------------- the other missions ---------------- */
  missions: [
    /* ===================== BACKEND ===================== */
    {
      id: "backend", name: "Backend", tagline: "Node.js + your capstone API, learned by building", icon: "🖧", accent: "#a78bfa", weekRange: "Wk 1–8",
      tracks: [
        {
          id: "be-learn", kind: "learn", name: "Learn",
          sections: [
            { id: "be-l-found", shortId: "F", name: "Foundations", note: "networking → Node → fs", targetWeek: 1, items: [
              { id: "be-l-01", title: "Networking & request/response cycle", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 1 },
              { id: "be-l-02", title: "HTTP methods & status codes", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 1 },
              { id: "be-l-03", title: "Node.js intro & runtime", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 1 },
              { id: "be-l-04", title: "Modules (require/exports) & process", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 1 },
              { id: "be-l-05", title: "fs module — sync", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 1 },
              { id: "be-l-06", title: "fs module — async (promises)", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 1 }
            ]},
            { id: "be-l-http", shortId: "HX", name: "HTTP, npm & Express", note: "", targetWeek: 2, items: [
              { id: "be-l-07", title: "HTTP module", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 2 },
              { id: "be-l-08", title: "npm deep dive", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 2 },
              { id: "be-l-09", title: "Express intro", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 2 },
              { id: "be-l-10", title: "Basic routing (GET/POST)", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 2 }
            ]},
            { id: "be-l-rest", shortId: "RST", name: "Middleware & REST", note: "", targetWeek: 3, items: [
              { id: "be-l-11", title: "Middleware (built-in / custom / 3rd-party)", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 3 },
              { id: "be-l-12", title: "REST API design", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 3 },
              { id: "be-l-13", title: "API versioning", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 3 },
              { id: "be-l-14", title: "Express project structure", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 3 },
              { id: "be-l-15", title: "Databases, ORM & MySQL intro", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 4 }
            ]},
            { id: "be-l-prisma", shortId: "PRI", name: "Prisma & Data", note: "Prisma docs quickstart", targetWeek: 4, items: [
              { id: "be-l-16", title: "Prisma quickstart & schema", type: "video", source: "Docs", urls: { primary: "https://www.prisma.io/docs/getting-started/quickstart" }, targetWeek: 4 },
              { id: "be-l-17", title: "Prisma CRUD", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 4 },
              { id: "be-l-18", title: "Prisma migrations & seeding", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 5 },
              { id: "be-l-19", title: "Prisma relations", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 5 },
              { id: "be-l-20", title: "Prisma transactions", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 5 }
            ]},
            { id: "be-l-auth", shortId: "AUT", name: "Auth & Security", note: "", targetWeek: 6, items: [
              { id: "be-l-21", title: "Auth vs Authz", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 6 },
              { id: "be-l-22", title: "JWT structure", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 6 },
              { id: "be-l-23", title: "Basic JWT auth", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 6 },
              { id: "be-l-24", title: "Refresh tokens", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 7 },
              { id: "be-l-25", title: "RBAC (role-based access control)", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 7 }
            ]},
            { id: "be-l-adv", shortId: "ADV", name: "Advanced & Deploy", note: "", targetWeek: 8, items: [
              { id: "be-l-26", title: "Node event loop deep dive", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 8 },
              { id: "be-l-27", title: "Error handling & custom error classes", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 8 },
              { id: "be-l-28", title: "TypeScript in Node + OOP", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 8 },
              { id: "be-l-29", title: "Deployment (Vercel/Render) + .env", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 8 },
              { id: "be-l-30", title: "Intro to LLD (low-level design)", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 8 }
            ]}
          ]
        },
        {
          id: "be-practice", kind: "practice", name: "Practice",
          sections: [
            { id: "be-p-labs", shortId: "LAB", name: "Hands-on Labs", note: "build each as you learn", targetWeek: 2, items: [
              { id: "be-p-01", title: "User-created modules", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 1 },
              { id: "be-p-02", title: "fs read/write app", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 1 },
              { id: "be-p-03", title: "Express GET/POST server", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 2 },
              { id: "be-p-04", title: "CRUD REST API", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 3 },
              { id: "be-p-05", title: "Logging + auth + error middleware", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 3 },
              { id: "be-p-06", title: "Prisma schema + migrations + relations", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 5 },
              { id: "be-p-07", title: "JWT register/login + protected routes", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 6 },
              { id: "be-p-08", title: "RBAC routes", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 7 },
              { id: "be-p-09", title: "Custom error-handling class", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 8 }
            ]},
            { id: "be-p-read", shortId: "BK", name: "Reading Refs", note: "skim alongside", targetWeek: 4, items: [
              { id: "be-p-10", title: "Node.js Design Patterns", type: "lab", source: "Book", urls: { primary: "" }, targetWeek: 4 },
              { id: "be-p-11", title: "Express in Action", type: "lab", source: "Book", urls: { primary: "" }, targetWeek: 3 }
            ]}
          ]
        }
      ]
    },

    /* ===================== DBMS ===================== */
    {
      id: "dbms", name: "Databases", tagline: "SQL + Mongo, threaded with LazyBull's data layer", icon: "🗄️", accent: "#34d399", weekRange: "Wk 5–9",
      tracks: [
        {
          id: "db-learn", kind: "learn", name: "Learn",
          sections: [
            { id: "db-l-sql", shortId: "SQL", name: "SQL Foundations", note: "freeCodeCamp PostgreSQL · CS50 SQL · Neso", baseUrl: "https://www.youtube.com/watch?v=qw--VYLpxG4", targetWeek: 5, items: [
              { id: "db-l-01", title: "Data & DBMS intro — types, schema, constraints", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 5 },
              { id: "db-l-02", title: "SQL intro — DDL/DML, MySQL Workbench", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 5 },
              { id: "db-l-03", title: "Querying — SELECT/FROM/WHERE/ORDER/LIMIT/DISTINCT", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 5 },
              { id: "db-l-04", title: "Aggregates, string & date functions", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 5 },
              { id: "db-l-05", title: "GROUP BY / HAVING, CASE, COALESCE", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 5 }
            ]},
            { id: "db-l-model", shortId: "MOD", name: "Modeling & Joins", note: "", targetWeek: 6, items: [
              { id: "db-l-06", title: "Data modeling — entities, attributes, keys", type: "video", source: "CS50", urls: { primary: "https://www.youtube.com/playlist?list=PLhQjrBD2T382v1MBjNOhPu9SiJ1fsD4C0" }, targetWeek: 6 },
              { id: "db-l-07", title: "Joins (inner/left/right)", type: "video", source: "CS50", urls: { primary: "https://www.youtube.com/playlist?list=PLhQjrBD2T382v1MBjNOhPu9SiJ1fsD4C0" }, targetWeek: 6 },
              { id: "db-l-08", title: "Joins (self/cross/full), non-equi", type: "video", source: "CS50", urls: { primary: "https://www.youtube.com/playlist?list=PLhQjrBD2T382v1MBjNOhPu9SiJ1fsD4C0" }, targetWeek: 6 },
              { id: "db-l-09", title: "Non-correlated subqueries", type: "video", source: "Neso", urls: { primary: "" }, targetWeek: 6 },
              { id: "db-l-10", title: "Correlated subqueries, EXISTS/NOT EXISTS", type: "video", source: "Neso", urls: { primary: "" }, targetWeek: 6 },
              { id: "db-l-11", title: "CTEs, views", type: "video", source: "Neso", urls: { primary: "" }, targetWeek: 6 }
            ]},
            { id: "db-l-norm", shortId: "NRM", name: "Normalization & Tuning", note: "exam-heavy", targetWeek: 7, items: [
              { id: "db-l-12", title: "Normalization (anomalies, 1NF–BCNF)", type: "video", source: "Neso", urls: { primary: "" }, targetWeek: 7 },
              { id: "db-l-13", title: "Transactions & ACID", type: "video", source: "Neso", urls: { primary: "" }, targetWeek: 7 },
              { id: "db-l-14", title: "Indexing & query optimization", type: "video", source: "Neso", urls: { primary: "" }, targetWeek: 7 }
            ]},
            { id: "db-l-mongo", shortId: "MNG", name: "MongoDB", note: "", targetWeek: 9, items: [
              { id: "db-l-15", title: "MongoDB intro — BSON, collections, CRUD", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 9 },
              { id: "db-l-16", title: "Mongo operators, embed vs reference", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 9 },
              { id: "db-l-17", title: "Schema best practices", type: "video", source: "Docs", urls: { primary: "" }, targetWeek: 9 },
              { id: "db-l-18", title: "Aggregation pipelines, $lookup", type: "video", source: "freeCodeCamp", urls: { primary: "" }, targetWeek: 9 }
            ]}
          ]
        },
        {
          id: "db-practice", kind: "practice", name: "Practice",
          sections: [
            { id: "db-p-sql", shortId: "SQL", name: "SQL Drills", note: "continue from LC SQL 175–197", targetWeek: 5, items: [
              { id: "db-p-01", title: "w3resource SQL exercises — basics", type: "lab", source: "w3resource", urls: { primary: "https://www.w3resource.com/sql-exercises/" }, targetWeek: 5 },
              { id: "db-p-02", title: "w3resource SQL exercises — joins & subqueries", type: "lab", source: "w3resource", urls: { primary: "https://www.w3resource.com/sql-exercises/" }, targetWeek: 6 },
              { id: "db-p-03", title: "LeetCode SQL 50 — continue from #197", type: "lab", source: "LeetCode", urls: { primary: "https://leetcode.com/studyplan/top-sql-50/" }, targetWeek: 6 }
            ]},
            { id: "db-p-design", shortId: "DSN", name: "Design & Normalize", note: "", targetWeek: 7, items: [
              { id: "db-p-04", title: "ER diagram + schema — university system", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 7 },
              { id: "db-p-05", title: "ER diagram + schema — LazyBull", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 7 },
              { id: "db-p-06", title: "Normalize a messy dataset to 3NF", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 7 }
            ]},
            { id: "db-p-mongo", shortId: "MNG", name: "Mongo Practice", note: "", targetWeek: 9, items: [
              { id: "db-p-07", title: "MongoDB CRUD on a sample dataset", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 9 },
              { id: "db-p-08", title: "Aggregation pipelines practice", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 9 },
              { id: "db-p-09", title: "Embedded vs referenced models", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 9 },
              { id: "db-p-10", title: "Silberschatz — Database System Concepts (ref)", type: "lab", source: "Book", urls: { primary: "" }, targetWeek: 8 }
            ]}
          ]
        }
      ]
    },

    /* ===================== MATH III ===================== */
    {
      id: "math", name: "Math III", tagline: "Calculus & Linear Algebra — pre-learn this deepest", icon: "📐", accent: "#fbbf24", weekRange: "Wk 1–8",
      tracks: [
        {
          id: "ma-learn", kind: "learn", name: "Learn",
          sections: [
            { id: "ma-l-la1", shortId: "LA1", name: "Matrices & Systems", note: "3B1B + MIT 18.06 Strang", targetWeek: 1, items: [
              { id: "ma-l-01", title: "3B1B — Essence of LA ch.1–4", type: "video", source: "3B1B", urls: { primary: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" }, targetWeek: 1 },
              { id: "ma-l-02", title: "MIT 18.06 — lectures 1–3", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8" }, targetWeek: 1 },
              { id: "ma-l-03", title: "MIT 18.06 — lectures 4–7 (elimination, rank/nullity)", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8" }, targetWeek: 1 }
            ]},
            { id: "ma-l-la2", shortId: "LA2", name: "Vector Spaces", note: "", targetWeek: 2, items: [
              { id: "ma-l-04", title: "3B1B — ch.3–13 (span, basis, transforms)", type: "video", source: "3B1B", urls: { primary: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" }, targetWeek: 2 },
              { id: "ma-l-05", title: "MIT 18.06 — lectures 9–11 (subspaces, independence)", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8" }, targetWeek: 2 },
              { id: "ma-l-06", title: "MIT 18.06 — lecture 21 (change of basis)", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8" }, targetWeek: 2 }
            ]},
            { id: "ma-l-eig", shortId: "EIG", name: "Eigen & PCA", note: "exam-critical", targetWeek: 3, items: [
              { id: "ma-l-07", title: "3B1B — ch.14 (eigenvectors)", type: "video", source: "3B1B", urls: { primary: "https://www.youtube.com/watch?v=PFDu9oVAE-g" }, targetWeek: 3 },
              { id: "ma-l-08", title: "MIT 18.06 — lectures 21–22 (eigen, diagonalization)", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8" }, targetWeek: 3 },
              { id: "ma-l-09", title: "MIT 18.06 — lectures 15–16 (inner product, projections)", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8" }, targetWeek: 4 },
              { id: "ma-l-10", title: "StatQuest — PCA", type: "video", source: "StatQuest", urls: { primary: "https://www.youtube.com/watch?v=FgakZw6K1QQ" }, targetWeek: 4 }
            ]},
            { id: "ma-l-calc1", shortId: "CA1", name: "Calculus Foundations", note: "", targetWeek: 5, items: [
              { id: "ma-l-11", title: "3B1B — Essence of Calculus ch.1–5", type: "video", source: "3B1B", urls: { primary: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr" }, targetWeek: 4 },
              { id: "ma-l-12", title: "MIT 18.02 — derivatives, extrema, concavity", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PL4C4C8A7D06566F38" }, targetWeek: 5 },
              { id: "ma-l-13", title: "MIT 18.02 — partials, total differential, chain rule", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PL4C4C8A7D06566F38" }, targetWeek: 5 }
            ]},
            { id: "ma-l-multi", shortId: "MUL", name: "Multivariable & Optimization", note: "", targetWeek: 6, items: [
              { id: "ma-l-14", title: "MIT 18.02 — parametric, contours, vector fields", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PL4C4C8A7D06566F38" }, targetWeek: 6 },
              { id: "ma-l-15", title: "MIT 18.02 — directional derivatives, Hessian", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PL4C4C8A7D06566F38" }, targetWeek: 6 },
              { id: "ma-l-16", title: "MIT 18.02 — multivariable extrema (2nd-deriv test)", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PL4C4C8A7D06566F38" }, targetWeek: 6 }
            ]},
            { id: "ma-l-grad", shortId: "GRD", name: "Gradients & Lagrange", note: "the ML hinge", targetWeek: 7, items: [
              { id: "ma-l-17", title: "Gradients & gradient descent (3B1B + 18.02)", type: "video", source: "3B1B", urls: { primary: "" }, targetWeek: 7 },
              { id: "ma-l-18", title: "ML-optimization connections", type: "video", source: "MIT", urls: { primary: "" }, targetWeek: 7 },
              { id: "ma-l-19", title: "MIT 18.02 — Lagrange multipliers", type: "video", source: "MIT", urls: { primary: "https://www.youtube.com/playlist?list=PL4C4C8A7D06566F38" }, targetWeek: 8 }
            ]}
          ]
        },
        {
          id: "ma-practice", kind: "practice", name: "Practice",
          sections: [
            { id: "ma-p-la", shortId: "LA", name: "Linear Algebra Sets", note: "Strang + MIT OCW 18.06 PSets", targetWeek: 2, items: [
              { id: "ma-p-01", title: "Strang — Intro to LA, ch.1–3 problems", type: "lab", source: "Book", urls: { primary: "" }, targetWeek: 1 },
              { id: "ma-p-02", title: "Strang — eigen/diagonalization problems", type: "lab", source: "Book", urls: { primary: "" }, targetWeek: 3 },
              { id: "ma-p-03", title: "MIT OCW 18.06 — PSets (selected)", type: "lab", source: "MIT", urls: { primary: "" }, targetWeek: 2 }
            ]},
            { id: "ma-p-calc", shortId: "CA", name: "Calculus Sets", note: "Thomas/Stewart + 18.02 PSets", targetWeek: 5, items: [
              { id: "ma-p-04", title: "Thomas/Stewart — single-variable exercises", type: "lab", source: "Book", urls: { primary: "" }, targetWeek: 5 },
              { id: "ma-p-05", title: "MIT OCW 18.02 — multivariable PSets", type: "lab", source: "MIT", urls: { primary: "" }, targetWeek: 6 },
              { id: "ma-p-06", title: "Optimization / Lagrange problem set", type: "lab", source: "Book", urls: { primary: "" }, targetWeek: 8 }
            ]},
            { id: "ma-p-code", shortId: "PY", name: "Applied Python", note: "", targetWeek: 4, items: [
              { id: "ma-p-07", title: "Implement PCA on a dataset", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 4 },
              { id: "ma-p-08", title: "Implement gradient descent for linear regression", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 7 }
            ]}
          ]
        }
      ]
    },

    /* ===================== LAZYBULL (capstone) ===================== */
    {
      id: "lazybull", name: "LazyBull", tagline: "Capstone — integrates Backend + DBMS + Math-III", icon: "🐂", accent: "#fb7185", weekRange: "Wk 3–10",
      tracks: [
        {
          id: "lb-build", kind: "build", name: "Build",
          sections: [
            { id: "lb-b-core", shortId: "BLD", name: "Milestones", note: "ship it incrementally", targetWeek: 8, items: [
              { id: "lb-b-01", title: "Pricing engine — Black-Scholes + Greeks", type: "milestone", source: "Build", urls: { primary: "" }, targetWeek: 8,
                subtasks: [ { id: "lb-b-01a", title: "Black-Scholes formula" }, { id: "lb-b-01b", title: "Delta" }, { id: "lb-b-01c", title: "Gamma" }, { id: "lb-b-01d", title: "Theta" }, { id: "lb-b-01e", title: "Vega" }, { id: "lb-b-01f", title: "Rho" } ] },
              { id: "lb-b-02", title: "Fast pricing infra — vectorized NumPy + caching", type: "milestone", source: "Build", urls: { primary: "" }, targetWeek: 8,
                subtasks: [ { id: "lb-b-02a", title: "Vectorize with NumPy" }, { id: "lb-b-02b", title: "Add caching layer" } ] },
              { id: "lb-b-03", title: "Heatmap-based spread builder (frontend)", type: "milestone", source: "Build", urls: { primary: "" }, targetWeek: 9,
                subtasks: [ { id: "lb-b-03a", title: "Grid/heatmap UI" }, { id: "lb-b-03b", title: "Spread construction" } ] },
              { id: "lb-b-04", title: "Simulated $100k paper-trading environment", type: "milestone", source: "Build", urls: { primary: "" }, targetWeek: 9,
                subtasks: [ { id: "lb-b-04a", title: "Portfolio & cash model" }, { id: "lb-b-04b", title: "Trade execution sim" } ] },
              { id: "lb-b-05", title: "Backend API + DB schema", type: "milestone", source: "Build", urls: { primary: "" }, targetWeek: 6,
                subtasks: [ { id: "lb-b-05a", title: "Scaffold Express + TS" }, { id: "lb-b-05b", title: "Prisma schema (users, portfolios, positions, trades)" }, { id: "lb-b-05c", title: "Auth (JWT + refresh + RBAC)" }, { id: "lb-b-05d", title: "Options-pricing endpoints" }, { id: "lb-b-05e", title: "Simulated-$100k trade endpoints" } ] },
              { id: "lb-b-06", title: "AI-assisted explanations (LLM API)", type: "milestone", source: "Build", urls: { primary: "" }, targetWeek: 9,
                subtasks: [ { id: "lb-b-06a", title: "LLM API integration" }, { id: "lb-b-06b", title: "Explanation/RAG feature" } ] },
              { id: "lb-b-07", title: "Deploy", type: "milestone", source: "Build", urls: { primary: "" }, targetWeek: 10,
                subtasks: [ { id: "lb-b-07a", title: "Deploy backend (Vercel/Render)" }, { id: "lb-b-07b", title: ".env + config" }, { id: "lb-b-07c", title: "End-to-end test" } ] }
            ]}
          ]
        },
        {
          id: "lb-learn", kind: "learn", name: "Learn-on-demand",
          sections: [
            { id: "lb-l-od", shortId: "OD", name: "On-Demand", note: "learn just before you need it", targetWeek: 8, items: [
              { id: "lb-l-01", title: "Options basics (calls/puts/spreads)", type: "video", source: "on-demand", urls: { primary: "" }, targetWeek: 8 },
              { id: "lb-l-02", title: "Greeks intuition", type: "video", source: "on-demand", urls: { primary: "" }, targetWeek: 8 },
              { id: "lb-l-03", title: "Black-Scholes derivation (ties to Math-III + probability)", type: "video", source: "on-demand", urls: { primary: "" }, targetWeek: 8 },
              { id: "lb-l-04", title: "LLM API integration for the explanation feature", type: "video", source: "on-demand", urls: { primary: "" }, targetWeek: 9 }
            ]}
          ]
        }
      ]
    },

    /* ===================== BEYOND SYLLABUS (stretch) ===================== */
    {
      id: "beyond", name: "Beyond Syllabus", tagline: "Stretch — start only after the courses are front-run", icon: "🧠", accent: "#60a5fa", weekRange: "Wk 9–10",
      tracks: [
        {
          id: "by-learn", kind: "learn", name: "Learn",
          sections: [
            { id: "by-l-karpathy", shortId: "K2H", name: "Karpathy — Zero to Hero", note: "the video series", baseUrl: "https://www.youtube.com/playlist?list=PLXYLzZ3XzIbi4lL43O6fIU_ojuZwBO6vi", targetWeek: 9, items: [
              { id: "by-l-01", title: "micrograd — building backprop", type: "video", source: "Karpathy", urls: { primary: "" }, targetWeek: 9 },
              { id: "by-l-02", title: "makemore — bigram & MLP", type: "video", source: "Karpathy", urls: { primary: "https://www.youtube.com/watch?v=PaCmpygFfXo" }, targetWeek: 9 },
              { id: "by-l-03", title: "makemore — batchnorm / wavenet", type: "video", source: "Karpathy", urls: { primary: "" }, targetWeek: 10 },
              { id: "by-l-04", title: "Let's build GPT", type: "video", source: "Karpathy", urls: { primary: "" }, targetWeek: 10 }
            ]},
            { id: "by-l-cs109", shortId: "109", name: "Stanford CS109 — Prob for CS", note: "supports pricing + ML", baseUrl: "https://www.youtube.com/playlist?list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg", targetWeek: 9, items: [
              { id: "by-l-05", title: "CS109 — lectures (probability foundations)", type: "video", source: "Stanford", urls: { primary: "" }, targetWeek: 9 },
              { id: "by-l-06", title: "CS109 — lectures (distributions, inference)", type: "video", source: "Stanford", urls: { primary: "" }, targetWeek: 10 }
            ]}
          ]
        },
        {
          id: "by-practice", kind: "practice", name: "Practice",
          sections: [
            { id: "by-p-impl", shortId: "IMP", name: "Re-implement", note: "", targetWeek: 9, items: [
              { id: "by-p-01", title: "Re-implement micrograd", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 9 },
              { id: "by-p-02", title: "Re-implement makemore", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 9 },
              { id: "by-p-03", title: "Build a small GPT", type: "lab", source: "Build", urls: { primary: "" }, targetWeek: 10 },
              { id: "by-p-04", title: "CS109 problem sets", type: "lab", source: "Stanford", urls: { primary: "" }, targetWeek: 10 }
            ]},
            { id: "by-p-backlog", shortId: "BLG", name: "Backlog (optional)", note: "add your own — OS / other courses", targetWeek: null, items: [] }
          ]
        }
      ]
    }
  ]
};
