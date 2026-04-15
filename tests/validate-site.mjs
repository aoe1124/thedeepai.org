import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

let html;

try {
  html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
} catch {
  assert.fail("index.html should exist at the project root");
}

const requiredSnippets = [
  "<!doctype html>",
  'name="viewport"',
  "--bg-page",
  "--bg-card",
  "--text-primary",
  "陈子游AI研究室",
  "探索 AI 技术落地",
  "作品展示 Works",
  "联系与关注 Connect",
  "小娃国学",
  "AI 伴读",
  "assets/xiaowa-guoxue-qr.jpg",
  "SBTI 人格测试",
  "https://sbti.thedeepai.org/",
  "你没事吧？",
  "https://sbti2.thedeepai.org/",
  "公众号",
  "assets/wechat-official-qr.jpg",
  "小红书主页",
  "陈子游AI研究室",
  "https://www.xiaohongshu.com/user/profile/5f09cc4b000000000100482e",
  'class="app-container"',
  'class="bento-grid"',
  'class="bento-card card-featured span-2"',
];

for (const snippet of requiredSnippets) {
  assert.ok(html.includes(snippet), `index.html should include ${snippet}`);
}

for (const className of [
  "profile-header",
  "section-title",
  "bento-grid",
  "bento-card",
  "card-featured",
  "span-2",
  "qr-frame",
  "connect-card",
]) {
  assert.ok(
    new RegExp(`class="[^"]*\\b${className}\\b`).test(html),
    `index.html should include .${className}`,
  );
}

const sections = html.match(/<section\b/g) ?? [];
assert.ok(sections.length >= 2, "page should include at least two content sections");

assert.ok(/max-width:\s*760px/.test(html), "page should use the compact reference width");
assert.ok(/background-size:\s*20px 20px/.test(html), "page should include the subtle reference grid background");
assert.ok(/@media\s*\(max-width:\s*600px\)/.test(html), "page should include reference-style mobile responsive CSS");
assert.ok(/--radius-box:\s*20px/.test(html), "bento cards should match the reference 20px outer radius");
assert.ok(/--radius-inner:\s*12px/.test(html), "inner elements should match the reference 12px radius");
assert.ok(/\.badge\s*\{[\s\S]*border-radius:\s*20px/.test(html), "featured badge should keep the rounded reference pill shape");
assert.ok(/\.icon-box\s*\{[\s\S]*border-radius:\s*10px/.test(html), "icon boxes should match the reference 10px radius");
assert.ok(/border-radius:\s*var\(--radius-box\)/.test(html), "bento cards should use the reference rounded card radius");
assert.ok(/\.bento-card\s*\{[\s\S]*transition:\s*var\(--transition\)/.test(html), "bento cards should include the reference hover transition");
assert.ok(!/TODO|TBD|lorem ipsum/i.test(html), "page should not contain placeholder drafting text");
assert.ok(!/Writing System|Agent Lab|hello@thedeepai\.org|把复杂想法做成/i.test(html), "page should remove previous invented content");
assert.ok(!/<h1\b[\s\S]*?<\/h1>/.test(html), "page should not use the oversized hero title");
assert.ok(!/letter-spacing:\s*-[0-9.]+/.test(html), "page should not use negative letter spacing");
assert.ok(!/class="[^"]*\bshell\b/.test(html), "page should remove the previous wide shell layout");
assert.ok(!/class="[^"]*\bwork-grid\b/.test(html), "page should remove the previous work grid layout");
assert.ok(!/class="[^"]*\bwork-card\b/.test(html), "page should remove the previous work card layout");
assert.ok(!/class="[^"]*\bsocial-grid\b/.test(html), "page should remove the previous social grid layout");
assert.ok(!/class="[^"]*\btopbar\b/.test(html), "page should remove the previous top navigation bar");
