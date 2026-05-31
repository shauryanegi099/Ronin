# Graph Report - .  (2026-05-31)

## Corpus Check
- Corpus is ~17,344 words - fits in a single context window. You may not need a graph.

## Summary
- 182 nodes · 367 edges · 9 communities detected
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.82)
- Token cost: 103,896 input · 2,000 output

## Community Hubs (Navigation)
- [[_COMMUNITY_App Orchestration|App Orchestration]]
- [[_COMMUNITY_Dashboard & Timeline Render|Dashboard & Timeline Render]]
- [[_COMMUNITY_Item Rows & Actions|Item Rows & Actions]]
- [[_COMMUNITY_Stats & Filter Pipeline|Stats & Filter Pipeline]]
- [[_COMMUNITY_Mission Model & Views|Mission Model & Views]]
- [[_COMMUNITY_Dates, Heatmap & Pace|Dates, Heatmap & Pace]]
- [[_COMMUNITY_Video Links & Timestamps|Video Links & Timestamps]]
- [[_COMMUNITY_Persistence & Migration|Persistence & Migration]]
- [[_COMMUNITY_Legacy Storage Key|Legacy Storage Key]]

## God Nodes (most connected - your core abstractions)
1. `ip()` - 15 edges
2. `esc()` - 13 edges
3. `refreshAll()` - 12 edges
4. `applyFilters()` - 12 edges
5. `renderItemHTML()` - 11 edges
6. `setActiveMission()` - 11 edges
7. `renderDashboard()` - 10 edges
8. `jumpToItem()` - 10 edges
9. `setTime()` - 10 edges
10. `assemble` - 10 edges

## Surprising Connections (you probably didn't know these)
- `assemble` --semantically_similar_to--> `algoLearn`  [INFERRED] [semantically similar]
  app.js → missions.js
- `Script load order data.js -> missions.js -> app.js so the two global datasets exist before assembly` --rationale_for--> `assemble`  [INFERRED]
  index.html → app.js
- `Offline-first: data and progress live entirely in the browser; no backend, no build step` --rationale_for--> `save`  [INFERRED]
  index.html → app.js
- `renderThisWeek` --references--> `#thisWeekBtn`  [INFERRED]
  app.js → index.html
- `#search` --references--> `applyFilters`  [INFERRED]
  index.html → app.js

## Hyperedges (group relationships)
- **Boot sequence (IIFE init)** — app_assemble, app_renderactivetrack, app_applystatetodom, app_refreshall, app_renderband, app_rendermissiongrid [INFERRED 0.85]
- **Video timestamp deep-link mechanism** — app_buildvideohref, app_effurl, app_effstart, app_settime, app_videocontrols [INFERRED 0.85]
- **computeStats-driven render pipeline** — app_computestats, app_renderdashboard, app_rendermeters, app_rendermissiongrid, app_renderbadges, app_renderpace [INFERRED 0.85]

## Communities

### Community 0 - "App Orchestration"
Cohesion: 0.11
Nodes (35): activeMission(), activeTrack(), applyFilters(), applyOpenState(), applyStateToDOM(), bigConfetti(), buildSection(), buildTrack() (+27 more)

### Community 1 - "Dashboard & Timeline Render"
Cohesion: 0.08
Nodes (31): ACH, checkProgressEvents, currentWeek, diffRow, exportBtn handler, meta, progress, rankOf (+23 more)

### Community 2 - "Item Rows & Actions"
Cohesion: 0.2
Nodes (22): addLink(), afterChange(), ctrls(), cycleStatus(), effStart(), effUrl(), esc(), fmtTime() (+14 more)

### Community 3 - "Stats & Filter Pipeline"
Cohesion: 0.12
Nodes (21): afterChange, ALL_ITEMS, applyFilters, applyStateToDOM, computeStats, cycleStatus, refreshAll, renderMeters (+13 more)

### Community 4 - "Mission Model & Views"
Cohesion: 0.11
Nodes (20): ALGO_GROUPS, applyOpenState, assemble, defaultTrackId, ITEM_BY_ID, jumpToItem, MISSIONS, renderActiveTrack (+12 more)

### Community 5 - "Dates, Heatmap & Pace"
Cohesion: 0.17
Nodes (19): animateNum(), computeStats(), currentWeek(), dayDiff(), diffRow(), dstr(), line(), lvl() (+11 more)

### Community 6 - "Video Links & Timestamps"
Cohesion: 0.2
Nodes (14): addLink, buildSection, buildTrack, buildVideoHref, effStart, effUrl, fmtTime, ip (+6 more)

### Community 7 - "Persistence & Migration"
Cohesion: 0.31
Nodes (9): importFile handler, isLegacyShape, load, migrateFromLegacy, MK (mc-meta-v1), PK (mc-progress-v1), save, SK_OLD (dsa-ascent-v1) (+1 more)

### Community 10 - "Legacy Storage Key"
Cohesion: 1.0
Nodes (1): MK_OLD (dsa-ascent-meta-v1)

## Knowledge Gaps
- **35 isolated node(s):** `MISSION_DATA`, `algoLearn`, `renderMeters`, `applyOpenState`, `setActiveTrack` (+30 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Legacy Storage Key`** (1 nodes): `MK_OLD (dsa-ascent-meta-v1)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `refreshAll` connect `Stats & Filter Pipeline` to `Dashboard & Timeline Render`, `Mission Model & Views`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Why does `renderDashboard` connect `Dashboard & Timeline Render` to `Stats & Filter Pipeline`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Why does `computeStats` connect `Stats & Filter Pipeline` to `Video Links & Timestamps`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **What connects `MISSION_DATA`, `algoLearn`, `renderMeters` to the rest of the system?**
  _35 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App Orchestration` be split into smaller, more focused modules?**
  _Cohesion score 0.11 - nodes in this community are weakly interconnected._
- **Should `Dashboard & Timeline Render` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `Stats & Filter Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._