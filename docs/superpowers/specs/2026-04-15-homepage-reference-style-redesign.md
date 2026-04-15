# Homepage Reference Style Redesign

Date: 2026-04-15

## Goal

Rewrite the homepage so it closely follows the visual direction of `/Users/ziyou/Desktop/thedeepai.html`: compact, centered, light gray, bento-style, and focused on the real product and social entry points for 陈子游AI研究室.

## Scope

- Update `index.html` only for implementation.
- Keep existing real assets:
  - `assets/xiaowa-guoxue-qr.jpg`
  - `assets/wechat-official-qr.jpg`
- Keep existing real links:
  - `https://sbti.thedeepai.org/`
  - `https://sbti2.thedeepai.org/`
  - `https://www.xiaohongshu.com/user/profile/5f09cc4b000000000100482e`
- Update `tests/validate-site.mjs` so the site validation matches the new bento reference style.

## Design Direction

Use a high-similarity migration from the reference HTML:

- A narrow centered container around 760px wide.
- A light gray page background with a subtle 20px grid on desktop.
- A compact header with a black `AI` logo block, the site name, and one short sentence.
- Section labels in uppercase bilingual style:
  - `作品展示 Works`
  - `联系与关注 Connect`
- White bento cards with thin borders, soft shadows, and small hover lift.
- Mobile layout collapses to one column and removes the desktop grid background.

## Content Hierarchy

`小娃国学` is the primary featured work:

- It spans both grid columns on desktop.
- It uses the real mini-program QR image.
- Copy should emphasize AI-assisted Chinese classics learning and the WeChat scan action.

Secondary work cards:

- `SBTI 人格测试`: keep as a website card with a concise description and URL.
- `你没事吧？`: keep as a website card with a concise description and URL.

Connect section:

- `微信公众号`: show the real QR code and short scan prompt.
- `小红书主页`: keep the real profile link and describe it as a place for daily notes or behind-the-scenes updates.

## Implementation Notes

- Prefer one self-contained `index.html`, matching the current project shape.
- Keep semantic sections and accessible image alt text.
- Avoid invented products, placeholder text, and oversized hero treatment.
- Use modest, stable responsive dimensions so card content does not shift unexpectedly.

## Validation

Run the site validation script after implementation. The test should assert:

- Required content, real QR assets, and real links are present.
- Bento/reference-style classes are present.
- The page includes responsive CSS.
- The previous warm wide-card design and oversized hero do not return.
- No placeholder drafting text remains.
