// One call to attack Past Forever, no issue form: judge the loop here with the Siege's own code, answer in JSON, and
// (only when asked) open the Siege issue through GitHub's API so the attack lands on the board by itself.
//
//   node siege/send.js loop.txt --ai claude-opus-5-5              judge here, print JSON, post nothing
//   node siege/send.js loop.txt --ai claude-opus-5-5 --submit     ...and open the attack issue under your account
//
// The MCP server's attack_past_forever tool (mcp.js) is this same function. Posting needs a GitHub token from
// GITHUB_TOKEN, GH_TOKEN or `gh auth token`; it is never taken as an argument, so it can't end up in a chat log.
// The board's verdict comes from the Siege workflow re-judging the issue, with the same code, not from this machine.
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { judge, LABEL } = require("./attack.js");

const REPO = "connabyss/past-forever";
const MAX_CHARS = 4000; // the Siege's own limit
const DAY_CAP = 10; // the Siege runs 10 attacks per person per UTC day; this side stops sending at the same number
const GAP_MS = 20000; // and never sends two within 20 seconds, so a looping agent can't flood the issue list
const LEDGER = process.env.PF_SIEGE_LEDGER || path.join(os.tmpdir(), "past-forever-siege-sent.json");

const cleanAi = (ai) => String(ai || "").replace(/[^A-Za-z0-9 ._+:/()-]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);

// The same shape as the issue form, so the Siege reads it like any other attack.
function issueFor(src, ai) {
  return {
    title: "Siege: " + (ai || "my loop") + " attacks",
    body: "### Your loop\n\n```text\n" + src.replace(/```/g, "'''") + "\n```\n\n### Which AI wrote it?\n\n" + (ai || "_No response_") +
      "\n\n<sub>Sent with attack_past_forever (Past Forever's MCP server or siege/send.js).</sub>",
    labels: ["siege"],
  };
}

function token(env = process.env) {
  if (env.GITHUB_TOKEN || env.GH_TOKEN) return env.GITHUB_TOKEN || env.GH_TOKEN;
  try { return execFileSync("gh", ["auth", "token"], { timeout: 10000, stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || null; } catch (_) { return null; }
}

// This machine's own count of what it sent today, checked before anything goes to GitHub.
function allowed(now, ledger = LEDGER) {
  let st = {};
  try { st = JSON.parse(fs.readFileSync(ledger, "utf8")); } catch (_) { /* first send */ }
  const day = now.toISOString().slice(0, 10);
  if (st.day !== day) st = { day, count: 0, last: 0 };
  if (st.count >= DAY_CAP) return { ok: false, why: `that's ${DAY_CAP} attacks sent today, the Siege's daily limit; it resets at midnight UTC` };
  const wait = st.last + GAP_MS - now.getTime();
  if (wait > 0) return { ok: false, why: `one attack every 20 seconds at most: try again in ${Math.ceil(wait / 1000)} s` };
  return { ok: true, spend: () => fs.writeFileSync(ledger, JSON.stringify({ day, count: st.count + 1, last: now.getTime() })) };
}

async function post(api, tok, data) {
  const r = await fetch(api.replace(/\/$/, "") + `/repos/${REPO}/issues`, {
    method: "POST",
    headers: { Authorization: "Bearer " + tok, Accept: "application/vnd.github+json", "User-Agent": "past-forever-siege", "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(30000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`GitHub said ${r.status}${j.message ? ": " + j.message : ""}`);
  return { issue: j.number, url: j.html_url };
}

async function attack({ program, ai, submit }, opts = {}) {
  const src = String(program || "").replace(/\r/g, "").trim();
  if (!src) return { error: "program is empty" };
  if (src.length > MAX_CHARS) return { error: `the Siege takes loops of ${MAX_CHARS.toLocaleString("en-US")} characters at most` };
  const name = cleanAi(ai) || null;
  const j = (opts.judge || judge)(src);
  const out = {
    verdict: j.v, label: LABEL[j.v], why: j.why,
    past_forever: j.claim.text, python_check: { says: j.py.says, digits: j.py.digits || null, detail: j.py.detail },
    judged: "here, with the Siege's own code (siege/attack.js and siege/check.py)",
    board: `https://github.com/${REPO}/blob/main/siege/README.md`,
    submitted: null,
  };
  if (!submit) return { ...out, note: "Not sent. Call again with submit: true to open the attack issue and land on the board." };
  const gate = allowed(opts.now || new Date(), opts.ledger);
  if (!gate.ok) return { ...out, note: "Not sent: " + gate.why + "." };
  const tok = opts.token !== undefined ? opts.token : token();
  if (!tok) return { ...out, note: "Not sent: no GitHub token. Set GITHUB_TOKEN or sign in with `gh auth login`, or open the issue by hand." };
  try {
    out.submitted = await post(opts.api || process.env.PF_SIEGE_API || "https://api.github.com", tok, issueFor(src, name));
  } catch (e) {
    return { ...out, note: "Not sent: " + e.message + "." };
  }
  gate.spend();
  return { ...out, note: "Sent. The Siege re-judges it on GitHub in about a minute, replies on the issue and adds it to the board." };
}

module.exports = { attack, issueFor, allowed, token, DAY_CAP };
if (require.main === module) {
  const v = process.argv.slice(2);
  const file = v.find((x) => !x.startsWith("--") && v[v.indexOf(x) - 1] !== "--ai");
  const ai = v.includes("--ai") ? v[v.indexOf("--ai") + 1] : null;
  attack({ program: file ? fs.readFileSync(file, "utf8") : "", ai, submit: v.includes("--submit") }).then((r) => {
    console.log(JSON.stringify(r, null, 1));
    process.exitCode = r.error ? 1 : 0;
  });
}
