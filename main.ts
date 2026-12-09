// The First $1,000 Playbook — one-line playbook entry (557 chars, gate 1-900).
// Writes the playbook text to /output/entry.txt, UTF-8, no trailing newline.
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "Day 1: your agent scrapes Google Maps for 300 dentists and plumbers in your city with no website or a broken one, and drafts each a 3-line email offering a one-page booking site for $260. Days 2-3: it sends 100 emails a day from your Gmail. About 1 in 10 replies, 1 in 7 of those buys. Days 3-7: for each buyer the agent builds the site in 20 minutes from a template, photos, services, booking form, and you collect $130 up front, $130 on delivery. 4 sales is $1,040; card fees take about $30. Cost to start: $0. Tonight: list 50 businesses with no website.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
