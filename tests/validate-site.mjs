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
  "--bg",
  "--ink",
  "--accent",
  "陈子游AI研究室",
  "小娃国学",
  "微信扫码体验小娃国学",
  "assets/xiaowa-guoxue-qr.jpg",
  "SBTI 人格测试",
  "https://sbti.thedeepai.org/",
  "你没事吧？",
  "https://sbti2.thedeepai.org/",
  "公众号",
  "assets/wechat-official-qr.jpg",
  "小红书",
  "陈子游AI研究室",
  "https://www.xiaohongshu.com/user/profile/5f09cc4b000000000100482e",
  'class="work-grid"',
  'class="work-card',
];

for (const snippet of requiredSnippets) {
  assert.ok(html.includes(snippet), `index.html should include ${snippet}`);
}

for (const className of ["works", "work-grid", "work-card", "social"]) {
  assert.ok(
    new RegExp(`class="[^"]*\\b${className}\\b`).test(html),
    `index.html should include .${className}`,
  );
}

const sections = html.match(/<section\b/g) ?? [];
assert.ok(sections.length >= 2, "page should include at least two content sections");

assert.ok(/@media\s*\(max-width:\s*720px\)/.test(html), "page should include mobile responsive CSS");
assert.ok(/border-radius:\s*(?:[0-8]px|var\(--radius\))/.test(html), "page should keep rounded corners modest");
assert.ok(/\.work-card\s*\{[\s\S]*min-height:\s*320px/.test(html), "work cards should share a stable equal height");
assert.ok(!/TODO|TBD|lorem ipsum/i.test(html), "page should not contain placeholder drafting text");
assert.ok(!/Writing System|Agent Lab|hello@thedeepai\.org|把复杂想法做成/i.test(html), "page should remove previous invented content");
assert.ok(!/<h1\b[\s\S]*?<\/h1>/.test(html), "page should not use the oversized hero title");
assert.ok(!/letter-spacing:\s*-[0-9.]+/.test(html), "page should not use negative letter spacing");
