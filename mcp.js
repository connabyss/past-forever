#!/usr/bin/env node
// Past Forever as an MCP server, for any coding AI that takes MCP servers (Claude Code, Cursor, Copilot, Codex...).
//
//   node mcp.js        (speaks MCP over stdin/stdout; no dependencies)
//
// Tools:
//   run_program        run a program through cli.js and get every shown line with the rule behind it
//   language_guide     the whole language guide (GUIDE.md), to read before writing programs
//   siege_attack_link  a ready-to-open link for a Siege attack issue, with the program and the AI's name filled in
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = __dirname;
const VERSION = require('./package.json').version;
const PROTOCOL = '2025-06-18';
const LIMIT = 20000; // characters of program text

const TOOLS = [
  {
    name: 'run_program',
    description: 'Run a Past Forever program and return what it shows, as JSON: {"lines": [{"text", "why"}], "error"}. ' +
      '"why" is the rule behind each answer, so you can check the reasoning. Read language_guide first if you are new to the language.',
    inputSchema: {
      type: 'object',
      properties: { program: { type: 'string', description: 'The program text, like "x = 5\\nforever: x = x × x\\nshow x".' } },
      required: ['program'],
    },
  },
  {
    name: 'language_guide',
    description: "Past Forever's language guide (GUIDE.md): every statement, operator and answer, with examples.",
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'siege_attack_link',
    description: 'Make a link that opens a Siege attack issue with this loop and your model name filled in. ' +
      'The Siege runs the loop through Past Forever and a separate Python checker; if they disagree, a person looks. ' +
      'Give the link to your person to open: it posts in public under their account. ' +
      'The program and model name ride inside the link itself, so opening or sharing it sends them to GitHub before anything is posted.',
    inputSchema: {
      type: 'object',
      properties: {
        program: { type: 'string', description: 'One loop: a start, one forever rule and a show.' },
        ai: { type: 'string', description: 'The model that wrote it, like "claude-opus-5-5".' },
      },
      required: ['program'],
    },
  },
];

function runProgram(program) {
  if (typeof program !== 'string' || !program.trim()) return { error: 'program is empty' };
  if (program.length > LIMIT) return { error: `program is longer than ${LIMIT} characters` };
  try {
    return JSON.parse(execFileSync(process.execPath, [path.join(ROOT, 'cli.js'), '-', '--json', '--why'],
      { input: program, timeout: 30000, maxBuffer: 1 << 24 }).toString());
  } catch (e) {
    // cli.js exits 1 when the program stops with an error; its JSON is still on stdout
    try { return JSON.parse(e.stdout.toString()); } catch (_) { return { lines: [], error: e.killed ? 'took longer than 30 seconds' : 'it crashed' }; }
  }
}

// The Siege takes 4,000 characters at most, so a longer loop is refused here rather than cut into a different one.
function attackLink(program, ai) {
  const code = String(program || '').trim();
  if (!code) return { error: 'program is empty' };
  if (code.length > 4000) return { error: 'the Siege takes loops of 4,000 characters at most' };
  const q = new URLSearchParams({ template: 'siege.yml', title: 'Siege: ' + String(ai || 'my loop').slice(0, 40), code });
  if (ai) q.set('ai', String(ai).slice(0, 40));
  return { link: 'https://github.com/connabyss/past-forever/issues/new?' + q.toString() };
}

function call(name, args) {
  args = args || {};
  if (name === 'run_program') {
    const r = runProgram(args.program);
    // a program that stops with an error is a failed run, even when it showed some lines first (they stay in the text)
    return { content: [{ type: 'text', text: JSON.stringify(r, null, 1) }], isError: Boolean(r.error) };
  }
  if (name === 'language_guide') return { content: [{ type: 'text', text: fs.readFileSync(path.join(ROOT, 'GUIDE.md'), 'utf8') }] };
  if (name === 'siege_attack_link') {
    const r = attackLink(args.program, args.ai);
    return { content: [{ type: 'text', text: r.link || r.error }], isError: Boolean(r.error) };
  }
  return null;
}

function handle(msg) {
  const { id, method, params } = msg;
  if (id === undefined || id === null) return null; // a notification, like notifications/initialized: no answer
  const ok = (result) => ({ jsonrpc: '2.0', id, result });
  const bad = (code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
  if (method === 'initialize') {
    return ok({ protocolVersion: PROTOCOL, capabilities: { tools: {} },
      serverInfo: { name: 'past-forever', version: VERSION } });
  }
  if (method === 'ping') return ok({});
  if (method === 'tools/list') return ok({ tools: TOOLS });
  if (method === 'tools/call') {
    const r = call(params && params.name, params && params.arguments);
    return r ? ok(r) : bad(-32602, 'no tool called ' + (params && params.name));
  }
  return bad(-32601, 'no method ' + method);
}

if (require.main === module) {
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buf += chunk;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line) continue;
      let reply;
      try { reply = handle(JSON.parse(line)); } catch (_) { reply = { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'that line is not JSON' } }; }
      if (reply) process.stdout.write(JSON.stringify(reply) + '\n');
    }
  });
}

module.exports = { handle, attackLink, runProgram, TOOLS };
