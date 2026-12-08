---
kind: tokens
revision: 1
status: approved
source_url: https://www.figma.com/design/mQSZH8vai3MnhGd7zlv1QW/Hojancy-3pageAirbnb?node-id=3330-602&m=dev
palette_hash: b8c7434417c6b8fc64609ecaeb508bbcfae7c7ab7cfb0344c3b174609e2b9ace
content_hash: 02fe9e1a73808857a9bd4bfe71a5c19317a757aca8315fb2e01fd639fc62390b
open_questions: 0
---
# 학생 색 역할 제안

학생 Figma 파일/노드·조회 시점: Hojancy-3pageAirbnb. Three imports, all 2026-12-08.

1. Node `393:9507` (Icon button part) → `shade-01` `#FFFFFF`, `shade-02` `#222222`, `neutral-02` `#EBEBEB`.
2. Node `3326:597` (palette frame, 11 rectangles) → `palette-primary` `#D33753`, `palette-primary-hover` `#D23755`, `primary-pressed` `#EB4C60`, `primary-focus` `#D33753`, `secondary` `#DDDDDD`, `secondary-hover` `#D3D3D3`, `secondary-pressed` `#C2C2C2`, `secondary-focus` `#EBEBEB`, `black` `#000000`, `white` `#FFFFFF`, `gray` `#EBEBEB`.
3. Node `3330:602` (rebuilt palette frame, 15 variables, `--fresh`) → **Added**: `palette-success` `#008A05`, `palette-warning` `#E07912`, `palette-text-secondary` `#717171`, `text-disable` `#B0B0B0`. **Changed**: none. **Kept**: 6.

Result: 18 color primitives, 4 gradient tokens, and still **0 declared semantic roles**. None of the student's Figma variable names matches a kit role name exactly — `text-disable` is one letter short of `text-disabled`, and `Primary` / `Primary-hover` arrived inside a `palette` collection so they became `palette-primary` / `palette-primary-hover`. Every mapping below is therefore an AI proposal that needs the student's bundled choice.

역할 선택의 근거와 학생이 결정할 질문: the kit's semantic role list is fixed at 16 (`.claude/rules/design-tokens.md`, generated from `ds.config.json` — "쓸 수 있는 semantic 토큰 (이게 전부다)"). No role may be added, and component CSS may not reference a primitive directly (G1). All 16 roles now have a source, so `open_questions` is 0.

Figma에 이미 선언된 semantic 역할은 아래 표에 중복 지정하지 않는다. None were declared.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 393:9507 | #FFFFFF | Brightest neutral in the palette; page background. The Focus L Secondary variant's root is literally `bg-white`. |
| surface | shade-01 | 393:9507 | #FFFFFF | The palette declares no separate surface step, so surface equals bg — the same conclusion the kit's own inference reached. Same primitive as `bg` for that reason. Duplicate `white` (#FFFFFF, 3326:597) left unused. |
| surface-raised | neutral-02 | 393:9507 | #EBEBEB | The IconButton's raised inner circle is exactly #EBEBEB in Default and Focus L Secondary. Same value as `gray` and `secondary-focus` (3326:597), left unused; `neutral-02` is chosen because it is the name declared by the part's own node. |
| border | secondary | 3326:597 | #DDDDDD | The IconButton's Default root fill; the lightest edge grey in the design. |
| border-strong | shade-02 | 393:9507 | #222222 | The IconButton's Focus ring border is exactly `border-2 border-[#222]`. Same primitive as `text`, justified because the design uses one near-black for both the icon stroke and the focus ring. |
| text | shade-02 | 393:9507 | #222222 | The avatar icon stroke is `stroke="#222222"`; the darkest declared neutral that is not pure black. `black` (#000000) is not used by any layer read so far and stays unused. |
| text-secondary | palette-text-secondary | 3330:602 | #717171 | Student-declared variable named "text-secondary" — a direct name match to the kit role. |
| text-disabled | text-disable | 3330:602 | #B0B0B0 | Student-declared variable named "text-disable", mapped to the kit's `text-disabled` role (the Figma name is one letter short). |
| primary | palette-primary | 3326:597 | #D33753 | Student variable "Primary"; equals the first stop of `--gradient-icon-button-1`. Duplicate `primary-focus` (#D33753) left unused. |
| primary-hover | palette-primary-hover | 3326:597 | #D23755 | Student variable "Primary-hover"; equals a stop of `--gradient-icon-button-2`. |
| primary-active | primary-pressed | 3326:597 | #EB4C60 | Student variable "Primary-pressed"; the kit's role for the pressed state; equals the linear stop of `--gradient-icon-button-3`. |
| on-primary | shade-01 | 393:9507 | #FFFFFF | Icon on the red gradient. Contrast computed by `--prepare`. IconButton Q-05 (the Primary icon SVG) is still unresolved, so this is a proposal from the palette's only white. |
| danger | palette-primary | 3326:597 | #D33753 | AI proposal: the kit's own inference rule places danger at hue 340–20°; #D33753 is hue ≈350°. No separate red is declared. Student chose "Use these roles". |
| success | palette-success | 3330:602 | #008A05 | Student-declared variable named "success" — a direct name match to the kit role. |
| warning | palette-warning | 3330:602 | #E07912 | Student-declared variable named "warning" — a direct name match to the kit role. |
| info | palette-primary | 3326:597 | #D33753 | AI proposal: the kit's own inference rule reuses the primary family when no hue 190–255° family exists. Student chose "Use these roles". |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 13.35:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.09:1 | warning |
| text-disabled | bg | 2.17:1 | disabled (exempt) |
| text-disabled | surface | 2.17:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.82:1 | disabled (exempt) |
| on-primary | primary | 4.73:1 | pass |
| on-primary | primary-hover | 4.75:1 | pass |
| on-primary | primary-active | 3.66:1 | warning |
| danger | bg | 4.73:1 | pass |
| danger | surface | 4.73:1 | pass |
| warning | bg | 3.04:1 | warning |
| warning | surface | 3.04:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 4.73:1 | pass |
| info | surface | 4.73:1 | pass |
<!-- token-contrast:end -->

## Primitives that no role can hold

The kit's 16 roles have no slot for a neutral surface-state ramp, and component CSS may not reference a primitive (G1) or repurpose a text role as a background. These imported values therefore have nowhere to go:

| primitive | 값 | Where the design uses it | Outcome |
|---|---|---|---|
| secondary-hover | #D3D3D3 | IconButton Secondary `:hover` (root and inner) | No role exists. Variant excluded via `scope_nodes` in `docs/plans/components/IconButton.md`. |
| secondary-pressed | #C2C2C2 | IconButton Secondary `:active` (root and inner) | No role exists. Variant excluded via `scope_nodes`. |
| — never declared — | #F7F7F7 | IconButton Disabled root (both types) | Not in any palette frame. All 3 Disabled variants excluded via `scope_nodes`. |
| — never declared — | #F2F2F2 | IconButton Disabled inner (both types) | Not in any palette frame. All 3 Disabled variants excluded via `scope_nodes`. |
| primary-focus | #D33753 | duplicate of palette-primary | Unused duplicate. |
| secondary-focus | #EBEBEB | duplicate of neutral-02 | Unused duplicate. |
| gray | #EBEBEB | duplicate of neutral-02 | Unused duplicate. |
| white | #FFFFFF | duplicate of shade-01 | Unused duplicate. |
| black | #000000 | not seen in any layer read so far | Unused. |

The role list itself is generated from `ds.config.json`, a kit file the AI must not edit, so it stays at 16. Extending it is an instructor decision.

Consequence for the IconButton part: the **Primary** type is fully expressible for Default / Hover / Pressed / Focus (gradient tokens plus `border-strong`). **Secondary** is expressible for Default and Focus only. All **S** variants are out of scope for a separate reason — variant 402:69's facts file shows the whole 28×28 button flattened into one image with its colours baked in, so it cannot be token-driven at all.

## 학생 검토

- 질문에 대한 학생 결정과 선택 이유: recorded below, all 2026-12-08.
- Q-01 (bundled role choice) — Q: Do you accept the recommended role table? → A: "Use these roles" (AI proposal, chosen in chat). Covers the 12 mappings proposed at that time, including `danger` → `palette-primary` and `info` → `palette-primary`, which remain AI proposals by origin.
- Q-02 (roles with no source) — Q: text-secondary, text-disabled, success and warning have no color in your palette. What should they use? → A: "I'll add those 4 colors in Figma" (chosen in chat). Outcome: node `3330:602` supplied `text-secondary` #717171, `text-disable` #B0B0B0, `success` #008A05, `warning` #E07912. All four map by name; no value was assumed or substituted.
- Q-03 (Secondary state fills with no role) — Q: Secondary's hover (#D3D3D3), pressed (#C2C2C2) and disabled (#F7F7F7 / #F2F2F2) fills have no role in the kit. What do you want to do? → A: "Build the expressible variants only" (chosen in chat). Handled in `docs/plans/components/IconButton.md` by narrowing `scope_nodes` to 6 of the 15 variants; no role was repurposed to hold them.
- `pnpm ds:apply-token-plan --prepare` — run after the answers above to fix the contrast table and the hashes. It computes only; it does not approve.
- 질문은 `ask_user_question` 선택지로 묻고 답은 AI가 여기에 `Q: … → A: … (chosen in chat)`으로 기록한다. 준비 뒤 AI가 역할→색을 대화창에 짧게 요약하고 "Approve revision N" / "Change something"으로 승인을 묻는다. 학생이 승인을 고른 뒤에만 AI가 `status: approved` 한 줄을 쓰고 `pnpm ds:apply-token-plan`을 실행한다. 학생에게 이 파일을 열어 고치라고 하지 않는다. JSON을 직접 편집하지 않는다.
- 승인 후 내용 변경은 새 revision과 재검토가 필요하다. AI는 학생의 승인 선택 없이 approved를 쓰지 않는다.
