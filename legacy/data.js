/* ============================================================
   DSA ASCENT — Roadmap dataset
   Each problem: { n: number, t: title, d: difficulty(E|M|H),
                   s: leetcode-slug, h?: pattern hint, p?: premium }
   ============================================================ */
window.ROADMAP = {
  title: "DSA ASCENT",
  subtitle: "Your next 255 problems — engineered from your LeetCode history",
  phases: [
    {
      id: "P1",
      name: "Plug the Pattern Holes",
      tag: "Week 1–2",
      accent: "#22d3ee",
      blurb: "Quick wins. These sit right next to things you're already good at.",
      topics: [
        {
          id: "1A", name: "Sliding Window", note: "the hard core you skipped",
          problems: [
            { n: 76, t: "Minimum Window Substring", d: "H", s: "minimum-window-substring" },
            { n: 424, t: "Longest Repeating Character Replacement", d: "M", s: "longest-repeating-character-replacement" },
            { n: 567, t: "Permutation in String", d: "M", s: "permutation-in-string" },
            { n: 438, t: "Find All Anagrams in a String", d: "M", s: "find-all-anagrams-in-a-string" },
            { n: 904, t: "Fruit Into Baskets", d: "M", s: "fruit-into-baskets" },
            { n: 1004, t: "Max Consecutive Ones III", d: "M", s: "max-consecutive-ones-iii" },
            { n: 1456, t: "Maximum Number of Vowels in a Substring of Given Length", d: "M", s: "maximum-number-of-vowels-in-a-substring-of-given-length" },
            { n: 1493, t: "Longest Subarray of 1's After Deleting One Element", d: "M", s: "longest-subarray-of-1s-after-deleting-one-element" },
            { n: 1438, t: "Longest Continuous Subarray With Absolute Diff ≤ Limit", d: "M", s: "longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit" },
            { n: 239, t: "Sliding Window Maximum", d: "H", s: "sliding-window-maximum", h: "monotonic deque" },
            { n: 30, t: "Substring with Concatenation of All Words", d: "H", s: "substring-with-concatenation-of-all-words" }
          ]
        },
        {
          id: "1B", name: "Prefix Sum & Difference Array", note: "560 and 238 are non-negotiable classics",
          problems: [
            { n: 238, t: "Product of Array Except Self", d: "M", s: "product-of-array-except-self" },
            { n: 560, t: "Subarray Sum Equals K", d: "M", s: "subarray-sum-equals-k" },
            { n: 974, t: "Subarray Sums Divisible by K", d: "M", s: "subarray-sums-divisible-by-k" },
            { n: 523, t: "Continuous Subarray Sum", d: "M", s: "continuous-subarray-sum" },
            { n: 525, t: "Contiguous Array", d: "M", s: "contiguous-array" },
            { n: 1248, t: "Count Number of Nice Subarrays", d: "M", s: "count-number-of-nice-subarrays" },
            { n: 930, t: "Binary Subarrays With Sum", d: "M", s: "binary-subarrays-with-sum" },
            { n: 304, t: "Range Sum Query 2D – Immutable", d: "M", s: "range-sum-query-2d-immutable" },
            { n: 1094, t: "Car Pooling", d: "M", s: "car-pooling", h: "difference array" },
            { n: 1109, t: "Corporate Flight Bookings", d: "M", s: "corporate-flight-bookings", h: "difference array" }
          ]
        },
        {
          id: "1C", name: "Stack & Monotonic Stack", note: "42 Trapping Rain Water is essential",
          problems: [
            { n: 155, t: "Min Stack", d: "M", s: "min-stack" },
            { n: 150, t: "Evaluate Reverse Polish Notation", d: "M", s: "evaluate-reverse-polish-notation" },
            { n: 394, t: "Decode String", d: "M", s: "decode-string" },
            { n: 496, t: "Next Greater Element I", d: "E", s: "next-greater-element-i" },
            { n: 503, t: "Next Greater Element II", d: "M", s: "next-greater-element-ii" },
            { n: 901, t: "Online Stock Span", d: "M", s: "online-stock-span" },
            { n: 42, t: "Trapping Rain Water", d: "H", s: "trapping-rain-water" },
            { n: 85, t: "Maximal Rectangle", d: "H", s: "maximal-rectangle" },
            { n: 32, t: "Longest Valid Parentheses", d: "H", s: "longest-valid-parentheses" },
            { n: 735, t: "Asteroid Collision", d: "M", s: "asteroid-collision" },
            { n: 316, t: "Remove Duplicate Letters", d: "M", s: "remove-duplicate-letters" },
            { n: 402, t: "Remove K Digits", d: "M", s: "remove-k-digits" }
          ]
        },
        {
          id: "1D", name: "Two Pointers & Array", note: "advanced fills",
          problems: [
            { n: 18, t: "4Sum", d: "M", s: "4sum" },
            { n: 31, t: "Next Permutation", d: "M", s: "next-permutation" },
            { n: 128, t: "Longest Consecutive Sequence", d: "M", s: "longest-consecutive-sequence" },
            { n: 41, t: "First Missing Positive", d: "H", s: "first-missing-positive" },
            { n: 189, t: "Rotate Array", d: "M", s: "rotate-array" },
            { n: 73, t: "Set Matrix Zeroes", d: "M", s: "set-matrix-zeroes" },
            { n: 48, t: "Rotate Image", d: "M", s: "rotate-image" },
            { n: 54, t: "Spiral Matrix", d: "M", s: "spiral-matrix" }
          ]
        }
      ]
    },
    {
      id: "P2",
      name: "Heaps · Greedy/Intervals · Backtracking",
      tag: "Week 2–3",
      accent: "#a78bfa",
      blurb: "Three patterns you've barely touched. Big, fast gains.",
      topics: [
        {
          id: "2A", name: "Heap / Priority Queue", note: "you've barely touched these — big gap",
          problems: [
            { n: 347, t: "Top K Frequent Elements", d: "M", s: "top-k-frequent-elements" },
            { n: 692, t: "Top K Frequent Words", d: "M", s: "top-k-frequent-words" },
            { n: 973, t: "K Closest Points to Origin", d: "M", s: "k-closest-points-to-origin" },
            { n: 1046, t: "Last Stone Weight", d: "E", s: "last-stone-weight" },
            { n: 295, t: "Find Median from Data Stream", d: "H", s: "find-median-from-data-stream" },
            { n: 480, t: "Sliding Window Median", d: "H", s: "sliding-window-median" },
            { n: 621, t: "Task Scheduler", d: "M", s: "task-scheduler" },
            { n: 767, t: "Reorganize String", d: "M", s: "reorganize-string" },
            { n: 502, t: "IPO", d: "H", s: "ipo" },
            { n: 253, t: "Meeting Rooms II", d: "M", s: "meeting-rooms-ii", p: true },
            { n: 1167, t: "Minimum Cost to Connect Sticks", d: "M", s: "minimum-cost-to-connect-sticks", p: true },
            { n: 1962, t: "Remove Stones to Minimize the Total", d: "M", s: "remove-stones-to-minimize-the-total" },
            { n: 786, t: "K-th Smallest Prime Fraction", d: "M", s: "k-th-smallest-prime-fraction" },
            { n: 373, t: "Find K Pairs with Smallest Sums", d: "M", s: "find-k-pairs-with-smallest-sums" },
            { n: 871, t: "Minimum Number of Refueling Stops", d: "H", s: "minimum-number-of-refueling-stops" }
          ]
        },
        {
          id: "2B", name: "Greedy & Intervals", note: "intervals are completely missing from your history",
          problems: [
            { n: 55, t: "Jump Game", d: "M", s: "jump-game" },
            { n: 134, t: "Gas Station", d: "M", s: "gas-station" },
            { n: 135, t: "Candy", d: "H", s: "candy" },
            { n: 763, t: "Partition Labels", d: "M", s: "partition-labels" },
            { n: 56, t: "Merge Intervals", d: "M", s: "merge-intervals" },
            { n: 57, t: "Insert Interval", d: "M", s: "insert-interval" },
            { n: 435, t: "Non-overlapping Intervals", d: "M", s: "non-overlapping-intervals" },
            { n: 452, t: "Minimum Number of Arrows to Burst Balloons", d: "M", s: "minimum-number-of-arrows-to-burst-balloons" },
            { n: 1288, t: "Remove Covered Intervals", d: "M", s: "remove-covered-intervals" },
            { n: 986, t: "Interval List Intersections", d: "M", s: "interval-list-intersections" },
            { n: 678, t: "Valid Parenthesis String", d: "M", s: "valid-parenthesis-string" },
            { n: 406, t: "Queue Reconstruction by Height", d: "M", s: "queue-reconstruction-by-height" },
            { n: 738, t: "Monotone Increasing Digits", d: "M", s: "monotone-increasing-digits" },
            { n: 122, t: "Best Time to Buy and Sell Stock II", d: "M", s: "best-time-to-buy-and-sell-stock-ii" },
            { n: 455, t: "Assign Cookies", d: "E", s: "assign-cookies" }
          ]
        },
        {
          id: "2C", name: "Backtracking", note: "the half you skipped",
          problems: [
            { n: 39, t: "Combination Sum", d: "M", s: "combination-sum" },
            { n: 40, t: "Combination Sum II", d: "M", s: "combination-sum-ii" },
            { n: 216, t: "Combination Sum III", d: "M", s: "combination-sum-iii" },
            { n: 77, t: "Combinations", d: "M", s: "combinations" },
            { n: 90, t: "Subsets II", d: "M", s: "subsets-ii" },
            { n: 47, t: "Permutations II", d: "M", s: "permutations-ii" },
            { n: 79, t: "Word Search", d: "M", s: "word-search" },
            { n: 131, t: "Palindrome Partitioning", d: "M", s: "palindrome-partitioning" },
            { n: 93, t: "Restore IP Addresses", d: "M", s: "restore-ip-addresses" },
            { n: 491, t: "Non-decreasing Subsequences", d: "M", s: "non-decreasing-subsequences" },
            { n: 698, t: "Partition to K Equal Sum Subsets", d: "M", s: "partition-to-k-equal-sum-subsets" },
            { n: 51, t: "N-Queens", d: "H", s: "n-queens" },
            { n: 52, t: "N-Queens II", d: "H", s: "n-queens-ii" },
            { n: 37, t: "Sudoku Solver", d: "H", s: "sudoku-solver" },
            { n: 60, t: "Permutation Sequence", d: "H", s: "permutation-sequence" }
          ]
        }
      ]
    },
    {
      id: "P3",
      name: "GRAPHS — your biggest gap",
      tag: "Week 3–5",
      accent: "#34d399",
      blurb: "Do this phase slowly and thoroughly. Everything downstream depends on it.",
      topics: [
        {
          id: "3A", name: "Grid + DFS/BFS Connectivity", note: "",
          problems: [
            { n: 200, t: "Number of Islands", d: "M", s: "number-of-islands" },
            { n: 695, t: "Max Area of Island", d: "M", s: "max-area-of-island" },
            { n: 133, t: "Clone Graph", d: "M", s: "clone-graph" },
            { n: 994, t: "Rotting Oranges", d: "M", s: "rotting-oranges" },
            { n: 542, t: "01 Matrix", d: "M", s: "01-matrix" },
            { n: 130, t: "Surrounded Regions", d: "M", s: "surrounded-regions" },
            { n: 417, t: "Pacific Atlantic Water Flow", d: "M", s: "pacific-atlantic-water-flow" },
            { n: 1020, t: "Number of Enclaves", d: "M", s: "number-of-enclaves" },
            { n: 733, t: "Flood Fill", d: "E", s: "flood-fill" },
            { n: 463, t: "Island Perimeter", d: "E", s: "island-perimeter" },
            { n: 1254, t: "Number of Closed Islands", d: "M", s: "number-of-closed-islands" },
            { n: 934, t: "Shortest Bridge", d: "M", s: "shortest-bridge" },
            { n: 1091, t: "Shortest Path in Binary Matrix", d: "M", s: "shortest-path-in-binary-matrix", h: "BFS" },
            { n: 1926, t: "Nearest Exit from Entrance in Maze", d: "M", s: "nearest-exit-from-entrance-in-maze", h: "BFS" },
            { n: 752, t: "Open the Lock", d: "M", s: "open-the-lock", h: "BFS" },
            { n: 127, t: "Word Ladder", d: "H", s: "word-ladder", h: "BFS" }
          ]
        },
        {
          id: "3B", name: "Topological Sort", note: "",
          problems: [
            { n: 207, t: "Course Schedule", d: "M", s: "course-schedule" },
            { n: 210, t: "Course Schedule II", d: "M", s: "course-schedule-ii" },
            { n: 310, t: "Minimum Height Trees", d: "M", s: "minimum-height-trees" },
            { n: 802, t: "Find Eventual Safe States", d: "M", s: "find-eventual-safe-states" },
            { n: 2115, t: "Find All Possible Recipes from Given Supplies", d: "M", s: "find-all-possible-recipes-from-given-supplies" },
            { n: 269, t: "Alien Dictionary", d: "H", s: "alien-dictionary", p: true }
          ]
        },
        {
          id: "3C", name: "Union-Find / Disjoint Set", note: "master the DSU template here — you'll reuse it constantly",
          problems: [
            { n: 547, t: "Number of Provinces", d: "M", s: "number-of-provinces" },
            { n: 684, t: "Redundant Connection", d: "M", s: "redundant-connection" },
            { n: 685, t: "Redundant Connection II", d: "H", s: "redundant-connection-ii" },
            { n: 1319, t: "Number of Operations to Make Network Connected", d: "M", s: "number-of-operations-to-make-network-connected" },
            { n: 990, t: "Satisfiability of Equality Equations", d: "M", s: "satisfiability-of-equality-equations" },
            { n: 721, t: "Accounts Merge", d: "M", s: "accounts-merge" },
            { n: 1202, t: "Smallest String With Swaps", d: "M", s: "smallest-string-with-swaps" },
            { n: 947, t: "Most Stones Removed with Same Row or Column", d: "M", s: "most-stones-removed-with-same-row-or-column" },
            { n: 959, t: "Regions Cut By Slashes", d: "M", s: "regions-cut-by-slashes" },
            { n: 1971, t: "Find if Path Exists in Graph", d: "E", s: "find-if-path-exists-in-graph" },
            { n: 839, t: "Similar String Groups", d: "H", s: "similar-string-groups" }
          ]
        },
        {
          id: "3D", name: "Shortest Path", note: "Dijkstra / Bellman-Ford / Floyd / 0-1 BFS",
          problems: [
            { n: 743, t: "Network Delay Time", d: "M", s: "network-delay-time", h: "Dijkstra" },
            { n: 787, t: "Cheapest Flights Within K Stops", d: "M", s: "cheapest-flights-within-k-stops", h: "Bellman-Ford" },
            { n: 1631, t: "Path With Minimum Effort", d: "M", s: "path-with-minimum-effort", h: "Dijkstra" },
            { n: 778, t: "Swim in Rising Water", d: "H", s: "swim-in-rising-water", h: "Dijkstra" },
            { n: 1514, t: "Path with Maximum Probability", d: "M", s: "path-with-maximum-probability", h: "Dijkstra" },
            { n: 1976, t: "Number of Ways to Arrive at Destination", d: "M", s: "number-of-ways-to-arrive-at-destination" },
            { n: 1334, t: "Find the City With the Smallest Number of Neighbors", d: "M", s: "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance", h: "Floyd-Warshall" },
            { n: 399, t: "Evaluate Division", d: "M", s: "evaluate-division" },
            { n: 815, t: "Bus Routes", d: "H", s: "bus-routes", h: "BFS" },
            { n: 1368, t: "Minimum Cost to Make at Least One Valid Path in a Grid", d: "H", s: "minimum-cost-to-make-at-least-one-valid-path-in-a-grid", h: "0-1 BFS" },
            { n: 2290, t: "Minimum Obstacle Removal to Reach Corner", d: "H", s: "minimum-obstacle-removal-to-reach-corner", h: "0-1 BFS" }
          ]
        },
        {
          id: "3E", name: "Minimum Spanning Tree", note: "",
          problems: [
            { n: 1584, t: "Min Cost to Connect All Points", d: "M", s: "min-cost-to-connect-all-points", h: "Prim/Kruskal" },
            { n: 1489, t: "Find Critical and Pseudo-Critical Edges in MST", d: "H", s: "find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree" }
          ]
        },
        {
          id: "3F", name: "Bipartite / Cycles / Advanced", note: "",
          problems: [
            { n: 785, t: "Is Graph Bipartite?", d: "M", s: "is-graph-bipartite" },
            { n: 886, t: "Possible Bipartition", d: "M", s: "possible-bipartition" },
            { n: 1192, t: "Critical Connections in a Network", d: "H", s: "critical-connections-in-a-network", h: "bridges / Tarjan" },
            { n: 332, t: "Reconstruct Itinerary", d: "H", s: "reconstruct-itinerary", h: "Eulerian path" }
          ]
        }
      ]
    },
    {
      id: "P4",
      name: "Trees (classics) + Tries",
      tag: "Week 4–6",
      accent: "#fbbf24",
      blurb: "Fill the classic tree gaps, then add the Trie toolkit.",
      topics: [
        {
          id: "4A", name: "Tree Classics", note: "the ones you're missing",
          problems: [
            { n: 226, t: "Invert Binary Tree", d: "E", s: "invert-binary-tree" },
            { n: 110, t: "Balanced Binary Tree", d: "E", s: "balanced-binary-tree" },
            { n: 543, t: "Diameter of Binary Tree", d: "E", s: "diameter-of-binary-tree" },
            { n: 236, t: "Lowest Common Ancestor of a Binary Tree", d: "M", s: "lowest-common-ancestor-of-a-binary-tree" },
            { n: 235, t: "Lowest Common Ancestor of a BST", d: "M", s: "lowest-common-ancestor-of-a-binary-search-tree" },
            { n: 199, t: "Binary Tree Right Side View", d: "M", s: "binary-tree-right-side-view" },
            { n: 230, t: "Kth Smallest Element in a BST", d: "M", s: "kth-smallest-element-in-a-bst" },
            { n: 297, t: "Serialize and Deserialize Binary Tree", d: "H", s: "serialize-and-deserialize-binary-tree" },
            { n: 124, t: "Binary Tree Maximum Path Sum", d: "H", s: "binary-tree-maximum-path-sum" },
            { n: 437, t: "Path Sum III", d: "M", s: "path-sum-iii" },
            { n: 113, t: "Path Sum II", d: "M", s: "path-sum-ii" },
            { n: 116, t: "Populating Next Right Pointers in Each Node", d: "M", s: "populating-next-right-pointers-in-each-node" },
            { n: 117, t: "Populating Next Right Pointers in Each Node II", d: "M", s: "populating-next-right-pointers-in-each-node-ii" },
            { n: 108, t: "Convert Sorted Array to BST", d: "E", s: "convert-sorted-array-to-binary-search-tree" },
            { n: 173, t: "Binary Search Tree Iterator", d: "M", s: "binary-search-tree-iterator" },
            { n: 662, t: "Maximum Width of Binary Tree", d: "M", s: "maximum-width-of-binary-tree" },
            { n: 1448, t: "Count Good Nodes in Binary Tree", d: "M", s: "count-good-nodes-in-binary-tree" },
            { n: 863, t: "All Nodes Distance K in Binary Tree", d: "M", s: "all-nodes-distance-k-in-binary-tree" }
          ]
        },
        {
          id: "4B", name: "Tries", note: "",
          problems: [
            { n: 208, t: "Implement Trie (Prefix Tree)", d: "M", s: "implement-trie-prefix-tree" },
            { n: 211, t: "Design Add and Search Words Data Structure", d: "M", s: "design-add-and-search-words-data-structure" },
            { n: 212, t: "Word Search II", d: "H", s: "word-search-ii" },
            { n: 648, t: "Replace Words", d: "M", s: "replace-words" },
            { n: 677, t: "Map Sum Pairs", d: "M", s: "map-sum-pairs" },
            { n: 1268, t: "Search Suggestions System", d: "M", s: "search-suggestions-system" },
            { n: 421, t: "Maximum XOR of Two Numbers in an Array", d: "M", s: "maximum-xor-of-two-numbers-in-an-array", h: "bit trie" }
          ]
        }
      ]
    },
    {
      id: "P5",
      name: "Dynamic Programming, in depth",
      tag: "Week 5–7",
      accent: "#fb7185",
      blurb: "Your DP is broad but shallow. This phase builds real depth.",
      topics: [
        {
          id: "5A", name: "1D / Decision DP", note: "",
          problems: [
            { n: 91, t: "Decode Ways", d: "M", s: "decode-ways" },
            { n: 139, t: "Word Break", d: "M", s: "word-break" },
            { n: 140, t: "Word Break II", d: "H", s: "word-break-ii" },
            { n: 279, t: "Perfect Squares", d: "M", s: "perfect-squares" },
            { n: 343, t: "Integer Break", d: "M", s: "integer-break" },
            { n: 264, t: "Ugly Number II", d: "M", s: "ugly-number-ii" },
            { n: 935, t: "Knight Dialer", d: "M", s: "knight-dialer" },
            { n: 790, t: "Domino and Tromino Tiling", d: "M", s: "domino-and-tromino-tiling" }
          ]
        },
        {
          id: "5B", name: "Knapsack / Coin Change", note: "the single most important DP gap to close",
          problems: [
            { n: 322, t: "Coin Change", d: "M", s: "coin-change" },
            { n: 518, t: "Coin Change II", d: "M", s: "coin-change-ii" },
            { n: 377, t: "Combination Sum IV", d: "M", s: "combination-sum-iv" },
            { n: 494, t: "Target Sum", d: "M", s: "target-sum" },
            { n: 474, t: "Ones and Zeroes", d: "M", s: "ones-and-zeroes" },
            { n: 1049, t: "Last Stone Weight II", d: "M", s: "last-stone-weight-ii" }
          ]
        },
        {
          id: "5C", name: "Stock Series", note: "do them as a set",
          problems: [
            { n: 309, t: "Best Time to Buy and Sell Stock with Cooldown", d: "M", s: "best-time-to-buy-and-sell-stock-with-cooldown" },
            { n: 714, t: "Best Time to Buy and Sell Stock with Transaction Fee", d: "M", s: "best-time-to-buy-and-sell-stock-with-transaction-fee" },
            { n: 123, t: "Best Time to Buy and Sell Stock III", d: "H", s: "best-time-to-buy-and-sell-stock-iii" },
            { n: 188, t: "Best Time to Buy and Sell Stock IV", d: "H", s: "best-time-to-buy-and-sell-stock-iv" }
          ]
        },
        {
          id: "5D", name: "Grid / 2D / String DP", note: "",
          problems: [
            { n: 64, t: "Minimum Path Sum", d: "M", s: "minimum-path-sum" },
            { n: 120, t: "Triangle", d: "M", s: "triangle" },
            { n: 931, t: "Minimum Falling Path Sum", d: "M", s: "minimum-falling-path-sum" },
            { n: 221, t: "Maximal Square", d: "M", s: "maximal-square" },
            { n: 174, t: "Dungeon Game", d: "H", s: "dungeon-game" },
            { n: 97, t: "Interleaving String", d: "M", s: "interleaving-string" },
            { n: 718, t: "Maximum Length of Repeated Subarray", d: "M", s: "maximum-length-of-repeated-subarray" },
            { n: 583, t: "Delete Operation for Two Strings", d: "M", s: "delete-operation-for-two-strings" },
            { n: 712, t: "Minimum ASCII Delete Sum for Two Strings", d: "M", s: "minimum-ascii-delete-sum-for-two-strings" },
            { n: 1035, t: "Uncrossed Lines", d: "M", s: "uncrossed-lines" },
            { n: 115, t: "Distinct Subsequences", d: "H", s: "distinct-subsequences" },
            { n: 10, t: "Regular Expression Matching", d: "H", s: "regular-expression-matching" },
            { n: 44, t: "Wildcard Matching", d: "H", s: "wildcard-matching" }
          ]
        },
        {
          id: "5E", name: "LIS & Subsequence", note: "",
          problems: [
            { n: 673, t: "Number of Longest Increasing Subsequence", d: "M", s: "number-of-longest-increasing-subsequence" },
            { n: 354, t: "Russian Doll Envelopes", d: "H", s: "russian-doll-envelopes" },
            { n: 646, t: "Maximum Length of Pair Chain", d: "M", s: "maximum-length-of-pair-chain" },
            { n: 1027, t: "Longest Arithmetic Subsequence", d: "M", s: "longest-arithmetic-subsequence" },
            { n: 1218, t: "Longest Arithmetic Subsequence of Given Difference", d: "M", s: "longest-arithmetic-subsequence-of-given-difference" },
            { n: 516, t: "Longest Palindromic Subsequence", d: "M", s: "longest-palindromic-subsequence" },
            { n: 1312, t: "Minimum Insertion Steps to Make a String Palindrome", d: "H", s: "minimum-insertion-steps-to-make-a-string-palindrome" }
          ]
        },
        {
          id: "5F", name: "Interval / Partition / Game DP", note: "",
          problems: [
            { n: 312, t: "Burst Balloons", d: "H", s: "burst-balloons" },
            { n: 1547, t: "Minimum Cost to Cut a Stick", d: "H", s: "minimum-cost-to-cut-a-stick" },
            { n: 132, t: "Palindrome Partitioning II", d: "H", s: "palindrome-partitioning-ii" },
            { n: 1000, t: "Minimum Cost to Merge Stones", d: "H", s: "minimum-cost-to-merge-stones" },
            { n: 375, t: "Guess Number Higher or Lower II", d: "M", s: "guess-number-higher-or-lower-ii" },
            { n: 486, t: "Predict the Winner", d: "M", s: "predict-the-winner" },
            { n: 1690, t: "Stone Game VII", d: "M", s: "stone-game-vii" }
          ]
        },
        {
          id: "5G", name: "Bitmask DP", note: "",
          problems: [
            { n: 526, t: "Beautiful Arrangement", d: "M", s: "beautiful-arrangement" },
            { n: 847, t: "Shortest Path Visiting All Nodes", d: "H", s: "shortest-path-visiting-all-nodes" },
            { n: 691, t: "Stickers to Spell Word", d: "H", s: "stickers-to-spell-word" },
            { n: 1125, t: "Smallest Sufficient Team", d: "H", s: "smallest-sufficient-team" },
            { n: 1494, t: "Parallel Courses II", d: "H", s: "parallel-courses-ii" }
          ]
        },
        {
          id: "5H", name: "Tree / Graph DP", note: "rerooting & more",
          problems: [
            { n: 968, t: "Binary Tree Cameras", d: "H", s: "binary-tree-cameras" },
            { n: 1372, t: "Longest ZigZag Path in a Binary Tree", d: "M", s: "longest-zigzag-path-in-a-binary-tree" },
            { n: 834, t: "Sum of Distances in Tree", d: "H", s: "sum-of-distances-in-tree", h: "rerooting" },
            { n: 2246, t: "Longest Path With Different Adjacent Characters", d: "H", s: "longest-path-with-different-adjacent-characters" }
          ]
        }
      ]
    },
    {
      id: "P6",
      name: "Advanced DS · Math · CF Layer",
      tag: "Week 6–7+",
      accent: "#60a5fa",
      blurb: "Interview design rounds + the foundations Codeforces actually tests.",
      topics: [
        {
          id: "6A", name: "Design / Advanced Data Structures", note: "",
          problems: [
            { n: 146, t: "LRU Cache", d: "M", s: "lru-cache" },
            { n: 460, t: "LFU Cache", d: "H", s: "lfu-cache" },
            { n: 380, t: "Insert Delete GetRandom O(1)", d: "M", s: "insert-delete-getrandom-o1" },
            { n: 381, t: "Insert Delete GetRandom O(1) – Duplicates allowed", d: "H", s: "insert-delete-getrandom-o1-duplicates-allowed" },
            { n: 232, t: "Implement Queue using Stacks", d: "E", s: "implement-queue-using-stacks" },
            { n: 225, t: "Implement Stack using Queues", d: "E", s: "implement-stack-using-queues" },
            { n: 622, t: "Design Circular Queue", d: "M", s: "design-circular-queue" },
            { n: 1146, t: "Snapshot Array", d: "M", s: "snapshot-array" },
            { n: 355, t: "Design Twitter", d: "M", s: "design-twitter" }
          ]
        },
        {
          id: "6B", name: "Fenwick Tree (BIT) / Segment Tree", note: "essential for Codeforces",
          problems: [
            { n: 307, t: "Range Sum Query – Mutable", d: "M", s: "range-sum-query-mutable", h: "BIT / segment tree" },
            { n: 315, t: "Count of Smaller Numbers After Self", d: "H", s: "count-of-smaller-numbers-after-self", h: "BIT / merge sort" },
            { n: 493, t: "Reverse Pairs", d: "H", s: "reverse-pairs", h: "BIT / merge sort" },
            { n: 327, t: "Count of Range Sum", d: "H", s: "count-of-range-sum" },
            { n: 218, t: "The Skyline Problem", d: "H", s: "the-skyline-problem", h: "segment tree / heap" },
            { n: 699, t: "Falling Squares", d: "H", s: "falling-squares", h: "segment tree" }
          ]
        },
        {
          id: "6C", name: "Math & Number Theory", note: "you're light here — and CF loves this",
          problems: [
            { n: 204, t: "Count Primes", d: "M", s: "count-primes", h: "Sieve of Eratosthenes" },
            { n: 1071, t: "Greatest Common Divisor of Strings", d: "E", s: "greatest-common-divisor-of-strings", h: "GCD" },
            { n: 2447, t: "Number of Subarrays With GCD Equal to K", d: "M", s: "number-of-subarrays-with-gcd-equal-to-k" },
            { n: 372, t: "Super Pow", d: "M", s: "super-pow", h: "modular exponentiation" },
            { n: 1359, t: "Count All Valid Pickup and Delivery Options", d: "H", s: "count-all-valid-pickup-and-delivery-options", h: "combinatorics" },
            { n: 866, t: "Prime Palindrome", d: "M", s: "prime-palindrome" },
            { n: 1390, t: "Four Divisors", d: "M", s: "four-divisors" },
            { n: 952, t: "Largest Component Size by Common Factor", d: "H", s: "largest-component-size-by-common-factor", h: "DSU + factorization" },
            { n: 1015, t: "Smallest Integer Divisible by K", d: "M", s: "smallest-integer-divisible-by-k" },
            { n: 1497, t: "Check If Array Pairs Are Divisible by k", d: "M", s: "check-if-array-pairs-are-divisible-by-k" }
          ]
        },
        {
          id: "6D", name: "Advanced Strings", note: "KMP / Z / Rolling Hash",
          problems: [
            { n: 459, t: "Repeated Substring Pattern", d: "E", s: "repeated-substring-pattern", h: "KMP" },
            { n: 214, t: "Shortest Palindrome", d: "H", s: "shortest-palindrome", h: "KMP" },
            { n: 1392, t: "Longest Happy Prefix", d: "H", s: "longest-happy-prefix", h: "KMP / Z / hashing" },
            { n: 187, t: "Repeated DNA Sequences", d: "M", s: "repeated-dna-sequences", h: "rolling hash" },
            { n: 1044, t: "Longest Duplicate Substring", d: "H", s: "longest-duplicate-substring", h: "binary search + rolling hash" },
            { n: 686, t: "Repeated String Match", d: "M", s: "repeated-string-match" },
            { n: 796, t: "Rotate String", d: "E", s: "rotate-string" }
          ]
        },
        {
          id: "6E", name: "Constructive / Observation / Ad Hoc", note: "CF-style on LeetCode",
          problems: [
            { n: 991, t: "Broken Calculator", d: "M", s: "broken-calculator" },
            { n: 397, t: "Integer Replacement", d: "M", s: "integer-replacement" },
            { n: 670, t: "Maximum Swap", d: "M", s: "maximum-swap" },
            { n: 869, t: "Reordered Power of 2", d: "M", s: "reordered-power-of-2" },
            { n: 1647, t: "Minimum Deletions to Make Character Frequencies Unique", d: "M", s: "minimum-deletions-to-make-character-frequencies-unique" },
            { n: 1296, t: "Divide Array in Sets of K Consecutive Numbers", d: "M", s: "divide-array-in-sets-of-k-consecutive-numbers" },
            { n: 1605, t: "Find Valid Matrix Given Row and Column Sums", d: "M", s: "find-valid-matrix-given-row-and-column-sums", h: "constructive" },
            { n: 2178, t: "Maximum Split of Positive Even Integers", d: "M", s: "maximum-split-of-positive-even-integers", h: "constructive" }
          ]
        }
      ]
    }
  ]
};
