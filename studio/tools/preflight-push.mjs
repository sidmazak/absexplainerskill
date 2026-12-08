#!/usr/bin/env bun
// preflight-push.mjs — PUSH HYGIENE LAW gate.
//
// This repo is a TEMPLATE + engine, not a film archive. Project sources and
// published films stay local (gitignored). Before committing/pushing run:
//
//   bun run preflight          # checks staged files
//   bun run preflight --all    # also flags untracked, non-ignored media > threshold
//
// Fails (exit 1) when a staged path is:
//   - inside studio/projects/ or public/film/
//   - a video/audio/archive/model file (.mp4 .mov .mkv .webm .wav .m4a .flac .ogg .zip .7z .gguf)
//   - larger than 20 MB (fonts/icons/docs stay well under this)
// Only what is staged is checked, so ignored project media never blocks a push.
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

const argv = process.argv.slice(2);
const checkAll = argv.includes('--all');
const MAX_MB = 20;

const git = (args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const status = git(['status', '--porcelain=v1']);
const staged = status.split('\n')
  .filter((l) => l.length > 3 && l[0] !== ' ' && l[0] !== '?' && l[0] !== '!')
  .map((l) => l.slice(3).replace(/^.* -> /, ''))
  .filter(Boolean);
const untracked = checkAll
  ? status.split('\n').filter((l) => l.startsWith('?? ')).map((l) => l.slice(3))
  : [];

const files = [...new Set([...staged, ...untracked])];
const BANNED_PREFIX = ['studio/projects/', 'public/film/'];
const BANNED_EXT = /\.(mp4|mov|mkv|webm|avi|wav|m4a|flac|ogg|mp3|zip|7z|rar|gguf|onnx|safetensors|pt|bin)$/i;

const problems = [];
for (const f of files) {
  const path = f.replace(/\\/g, '/');
  if (BANNED_PREFIX.some((p) => path.startsWith(p))) {
    problems.push(`${path} — project/film content stays local (gitignored by design)`);
    continue;
  }
  if (BANNED_EXT.test(path)) {
    problems.push(`${path} — media/archive/model binary must not be pushed`);
    continue;
  }
  let size = 0;
  try { size = statSync(path).size; } catch { continue; }
  if (size > MAX_MB * 1024 * 1024) {
    problems.push(`${path} — ${(size / 1024 / 1024).toFixed(1)} MB > ${MAX_MB} MB limit`);
  }
}

if (problems.length) {
  console.error('[preflight] BLOCKED — do not push:');
  for (const p of problems) console.error('  ✗ ' + p);
  console.error('\nUnstage with: git restore --staged <path>');
  console.error('Keep project media under studio/projects/ and public/film/ (both gitignored).');
  process.exit(1);
}

console.log(`[preflight] OK — ${files.length} staged/untracked path(s) checked; no project media, archives or files > ${MAX_MB} MB.`);
