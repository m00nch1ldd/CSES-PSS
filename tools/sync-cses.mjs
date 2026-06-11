import { writeFile } from "node:fs/promises";

const descriptions = {
  "Introductory Problems": "Direct implementation, arithmetic observations, recursion, and backtracking warmups.",
  "Sorting and Searching": "Greedy sweeps, binary search, two pointers, sets, maps, and order-statistics patterns.",
  "Dynamic Programming": "State design, transitions, path counting, knapsack variants, and bitmask DP.",
  "Graph Algorithms": "Traversal, shortest paths, connectivity, SCCs, flows, matchings, and graph construction.",
  "Range Queries": "Prefix sums, Fenwick trees, segment trees, sparse tables, and persistent structures.",
  "Tree Algorithms": "DFS order, binary lifting, rerooting, path queries, and centroid-style counting.",
  Mathematics: "Modular arithmetic, combinatorics, number theory, matrices, probabilities, and games.",
  "String Algorithms": "KMP, hashing, tries, suffix arrays, automata, and palindrome structures.",
  Geometry: "Orientation tests, polygon formulas, sweep lines, convex hulls, and distance geometry.",
  "Advanced Techniques": "Meet-in-the-middle, bitsets, treaps, offline connectivity, flows, and optimization DP.",
  "Sliding Window Problems": "Fixed-length window aggregation, order statistics, frequency tracking, and online window updates.",
  "Interactive Problems": "Interactive-style tasks from the official CSES archive; local runners are disabled for these by design.",
  "Bitwise Operations": "Bit tricks, xor bases, SOS DP, subset transforms, and binary counting patterns.",
  "Construction Problems": "Constructive permutations, grids, tournaments, tilings, and proof-by-construction outputs.",
  "Advanced Graph Problems": "Advanced connectivity, orientations, tree encodings, graph structure, and offline graph queries.",
  "Counting Problems": "Combinatorial counting, DP over structures, inclusion-exclusion, and distribution counting.",
  "Additional Problems I": "Mixed advanced practice from the official additional problem set.",
  "Additional Problems II": "Mixed advanced practice from the official additional problem set."
};

const html = await fetch("https://cses.fi/problemset/").then((response) => response.text());
const categories = [];
const problems = [];

for (const [, rawCategory, block] of html.matchAll(/<h2>(.*?)<\/h2><ul class="task-list">([\s\S]*?)<\/ul>/g)) {
  const title = decode(rawCategory);
  if (title === "General") continue;

  const category = {
    id: slugify(title),
    title,
    description: descriptions[title] || `Official CSES ${title} tasks.`,
    total: 0
  };

  for (const [, taskId, rawTitle] of block.matchAll(/<li class="task"><a href="\/problemset\/task\/(\d+)">(.*?)<\/a>/g)) {
    const taskTitle = decode(rawTitle);
    category.total += 1;
    problems.push({
      id: taskId,
      slug: slugify(taskTitle),
      title: taskTitle,
      category: category.id,
      officialCategory: title,
      difficulty: "Unknown",
      csesLink: `https://cses.fi/problemset/task/${taskId}/`,
      keywords: [...new Set((taskTitle.toLowerCase().match(/[a-z0-9]+/g) || []).filter((word) => word.length > 1))].sort()
    });
  }

  if (category.total) categories.push(category);
}

await writeFile(
  "assets/catalog.js",
  `window.CSES_CATEGORIES = ${JSON.stringify(categories, null, 2)};\n\nwindow.CSES_PROBLEMS = ${JSON.stringify(problems, null, 2)};\n`
);

console.log(`Wrote ${problems.length} CSES tasks across ${categories.length} categories.`);

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function decode(value) {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .trim();
}
