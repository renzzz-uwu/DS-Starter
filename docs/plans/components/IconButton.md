---
kind: component
component: IconButton
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/mQSZH8vai3MnhGd7zlv1QW/Hojancy-3pageAirbnb?node-id=393-9507&m=dev
scope_nodes: [393:9506, 393:9502, 414:1896, 414:1903, 414:1910, 414:1924, 402:69, 402:73, 402:77, 402:81, 402:87]
facts_complete: true
open_questions: 0
---

# IconButton 컴포넌트 구현 계획

> Ready for the student's approval. No implementation file has been changed yet. `approved` is set only by the student choosing "Approve revision 1".

## 1. 요청과 적용 규칙

- 요청한 작업: Implement the Figma component set "Icon button" (node 393:9507) as the kit's **existing shared** `IconButton` part, and update `IconButton.stories.tsx`. Student request 2026-12-08: "build the button for me and update the Storybook".
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 §1–§6; `.claude/rules/design-tokens.md` (generated, role list + G1 primitive ban). `docs/ai-component-workflow.md` and `docs/ai-design-system-spec.md` are **not read in this session** — read before implementation.
- Figma 파일·노드·조회 시점·캐시 여부: Hojancy-3pageAirbnb, part node 393:9507, pre-read by the prompt hook 2026-12-08 (data read 2026-12-07 20:19, unchanged on the later re-read). Facts file `node_modules/.cache/ds-figma/facts-mQSZH8vai3MnhGd7zlv1QW-393-9507.md`; variant files read: `414-1896`, `393-9502`, `402-69`.
- 대상 코드·토큰 기준 버전: `src/components/IconButton/{IconButton.tsx,IconButton.css,IconButton.stories.tsx,index.ts}` — unchanged starter part. `src/tokens/tokens.css` after `pnpm ds:apply-token-plan` on 2026-12-08: 18 primitives, 4 gradient tokens, **16 semantic roles applied (`human 1.00`)** from the approved `docs/plans/tokens.md` revision 1 (`palette_hash b8c74344…`, `content_hash 02fe9e1a…`).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma name check "Icon button · code name IconButton"; kit catalog "A button that shows only an icon… `label` is its accessible name" | Icon-only button; the kit's existing role is kept and the Figma set restyles it. | confirmed (chosen in chat) |
| 누를 수 있는 영역 | Base 40×40 root with the inner circle 40×40 at 0,0 | The whole circle is the hit area; no separate inner target. | confirmed (chosen in chat) |
| 클릭/선택/열림 동작 | `IconButton.tsx` spreads `ButtonHTMLAttributes`, `type="button"` default | Native `onClick` kept; no action invented. | confirmed (chosen in chat) |
| 키보드·포커스 범위 | 393:9502 = 44×44 root, `bg-white`, `border-2 border-[#222]`, `rounded-[100px]`, inner 36×36 at 2px | One Tab stop. `:focus-visible` reproduces the 44×44 outer ring via `outline: var(--border-width-thick) solid var(--color-border-strong); outline-offset: var(--border-width-thick)` — the ring's outer edge lands at 44px with **no layout shift**, and the 2px gap shows the parent background (white, as in the source). The 36×36 disc is a `::before` at `inset: 2px` on the part's own class. | confirmed (chosen in chat) |
| disabled 동작 | Disabled variants exist (393:9503, 414:1917, 402:87) but all are out of scope | Native `disabled` attribute, never a state prop. The starter's existing `:disabled` rule is left untouched because Figma's disabled fills have no role. | confirmed (chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `src/components/IconButton` via `index.ts`. **Consumer inventory 2026-12-08**: `grep "components/IconButton"` over `src/**/*.{ts,tsx}` returns only `IconButton.stories.tsx:9` (its own title) and a comment at `Icon/Icon.tsx:23`. No component imports it and `my-website/pages/` does not exist, so the square → round change has **zero existing consumers** to break.
- 기존 props·stories에서 확인한 지원 범위: `variant: "primary"|"secondary"|"ghost"|"danger"`, `size: "sm"|"md"|"lg"` (28/32/40px = `--spacing`×7/8/10), `icon?: ReactNode`, `label: string` (required → `aria-label` + `title`), `children`, native button attributes, `forwardRef`, `data-testid="ds-iconbutton"`, classes `ds-iconbutton`, `ds-iconbutton--<variant>`, `ds-iconbutton--<size>`, `ds-iconbutton__icon`.
- 기존 원본 수정 또는 새 부품이 필요한 이유: the Figma part's code name **is** IconButton, so the shared part is restyled in place. No second part, no copy.
- 변경할 파일: `IconButton.css` and `IconButton.stories.tsx`. **`IconButton.tsx` is not changed** — the confirmed API mapping needs no prop change.
- 승인된 변경에서 영향받는 기존 사용처: none (see inventory). Figma sizes map onto existing sizes exactly: S = 28px = `--spacing`×7 = `sm`, L = 40px = `--spacing`×10 = `lg`. `md` (32px) has no Figma specimen and keeps the starter's styling.

## 4. Nested parts

No Figma instance appears below node 393:9507 — only plain layers (`Background` ellipse, `Focus / outer ring`, `Focus / inner ring`, `Chevron left` frame) and SVG assets.

- Confirmed absence of nested instances and evidence: the hook's "Extra layers that appear in a state" and "SVGs found in each state" name no component instance; the base variant code and the 414:1896 / 393:9502 / 402:69 variant code contain only `div` and `img`, no instance. The icon slot stays `icon?: ReactNode` → `none — the icon is content supplied by the caller, not a nested part of this component`.
- The stories pass the kit's approved `Icon` part through that existing prop (student choice 2026-12-08). `IconButton.tsx` does not import `Icon`, so this is story content, not a nested part, and no nested-part identity or child-callback check applies.

## 5. Figma 상태·크기 전체 목록

All 15 combinations were read by the hook. `scope_nodes` limits implementation to the 6 rows marked **in scope**; the other 9 are recorded as read but deliberately not implemented, with the reason.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 393:9506 Default · L · Secondary | base code inline, 40×40 | persistent default | root + inner circle | root `#DDDDDD`, inner `#EBEBEB` | 19×19 avatar, stroke `#222222` 1.5 | `size="lg" variant="secondary"` | confirmed — in scope |
| 393:9502 Focus · L · Secondary | facts file 393-9502, **44×44** | `:focus-visible` | root bg + border + inner disc | root `white`, `border-2 #222`, `rounded-[100px]`, inner **36×36 at 2px** `#EBEBEB` | 20×20 `imgContainer` | `:focus-visible` on lg/secondary | confirmed — in scope |
| 414:1896 Default · L · Primary | facts file 414-1896, 40×40 | persistent default | root + inner | root `#DDDDDD`, inner `--gradient-icon-button-1` | 20×20 container → ≈19×19 | `size="lg" variant="primary"` | confirmed — in scope |
| 414:1903 Hover · L · Primary | facts file 414-1903, 40×40 | `:hover` | root + inner | both `--gradient-icon-button-2` | present | `:hover` on lg/primary | confirmed — in scope |
| 414:1910 Pressed · L · Primary | facts file 414-1910, 40×40 | `:active` | root + inner | both `--gradient-icon-button-3` | present | `:active` on lg/primary | confirmed — in scope |
| 414:1924 Focus · L · Primary | facts file 414-1924, **44×44** | `:focus-visible` | root border + inner | `border #222222`, inner `--gradient-icon-button-4` | 20×20 `imgContainer` | `:focus-visible` on lg/primary | confirmed — in scope |
| 393:9504 Hover · L · Secondary | facts file 393-9504 | `:hover` | root + inner | both `#D3D3D3` | present | — | out of scope — `#D3D3D3` has no role (Q-06) |
| 393:9505 Pressed · L · Secondary | facts file 393-9505 | `:active` | root + inner | both `#C2C2C2` | present | — | out of scope — `#C2C2C2` has no role (Q-06) |
| 393:9503 Disabled · L · Secondary | facts file 393-9503 | native `disabled` | root + inner | `#F7F7F7` / `#F2F2F2` | present | — | out of scope — neither value was ever declared in Figma |
| 414:1917 Disabled · L · Primary | facts file 414-1917 | native `disabled` | root + inner | `#F7F7F7` / `#F2F2F2`, gradient replaced | present | — | out of scope — same |
| 402:69 Default · S · Secondary | facts file 402-69, 28×28 | persistent default | whole button | **flattened into ONE `img`**, `absolute inset-0 size-full` | baked into the asset | — | out of scope — colours baked into an SVG, not token-drivable |
| 402:73 Hover · S · Secondary | facts file 402-73 | `:hover` | ellipse 30×30 at −1,−1 | flattened asset | baked | — | out of scope — same |
| 402:77 Pressed · S · Secondary | facts file 402-77 | `:active` | ellipse 26.6×26.6 at 0.7,0.7 | flattened asset | baked | — | out of scope — same |
| 402:81 Focus · S · Secondary | facts file 402-81 | `:focus-visible` | rings 36×36 at −4,−4 and 32×32 at −2,−2 | flattened asset | baked | — | out of scope — same |
| 402:87 Disabled · S · Secondary | facts file 402-87 | native `disabled` | ellipse 28×28 | flattened asset | baked | — | out of scope — same |

- Focus 링이 감싸는 정확한 범위와 근거: the source ring's outer edge is 44px around a 40px button, i.e. 2px dark ring + 2px gap. `outline: var(--border-width-thick) solid var(--color-border-strong)` with `outline-offset: var(--border-width-thick)` reproduces exactly that 44px outer edge without changing the button's box, and the part's background switches to `--color-bg` while a `::before` at `inset: 2px` draws the 36px `--color-surface-raised` disc. The 2px gap therefore shows the parent background, which is white in the source — so the story canvas must be white (§10).
- Figma에 실제로 없는 상태·조합: no S × Primary combination exists; no `md` size; no `ghost` or `danger` type.
- 미조회/실패/잘린 응답: `Gradient 01/02/03` variable values were never sent by Figma; the kit built `--gradient-icon-button-1…4` from the design instead, which is the sanctioned source for those fills. The three icon SVG downloads failed (§7).

## 6. 색·alpha·디자인 토큰 대응

All roles below are **applied** in `src/tokens/tokens.css` (`human 1.00`) from the approved token plan. No alpha is used anywhere in this part; every fill is opaque.

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 비고 |
|---|---|---|---|---|---|---|
| Secondary root, Default (393:9506) | `#DDDDDD` | `secondary` | `--color-border` | `#DDDDDD` | exact | painted per the source although the inner disc covers it |
| Secondary inner disc, Default | `#EBEBEB` | `neutral-02` | `--color-surface-raised` | `#EBEBEB` | exact | the visible resting fill |
| Secondary icon stroke | `#222222`, alpha 1, stroke 1.5 | `shade-02` | `--color-text` | `#222222` | exact | monochrome → `currentColor` is allowed |
| Focus root background (both L types) | `#FFFFFF` (`bg-white`) | `shade-01` | `--color-bg` | `#FFFFFF` | exact | |
| Focus ring border (both L types) | `#222222`, 2px | `shade-02` | `--color-border-strong` + `--border-width-thick` | `#222222`, `2px` | exact | |
| Focus inner disc, Secondary | `#EBEBEB` 36×36 at 2px | `neutral-02` | `--color-surface-raised` | `#EBEBEB` | exact | |
| Primary root, Default | `#DDDDDD` | `secondary` | `--color-border` | `#DDDDDD` | exact | covered by the inner disc |
| Primary inner, Default (414:1896) | radial `rgba(211,55,83)`→`rgba(199,45,101)` | gradient token | `background-image: var(--gradient-icon-button-1)` | as declared | exact, kit-made | never rewritten as a literal gradient |
| Primary root+inner, Hover (414:1903) | radial `rgba(199,45,101)`→`rgba(210,55,85)` | gradient token | `var(--gradient-icon-button-2)` | as declared | exact | |
| Primary root+inner, Pressed (414:1910) | `linear-gradient(90deg, rgb(235,76,96), rgb(235,76,96))` + radial | gradient token | `var(--gradient-icon-button-3)` | as declared | exact | |
| Primary inner, Focus (414:1924) | radial, 36×36 box | gradient token | `var(--gradient-icon-button-4)` | as declared | exact | token was generated from a 36×36 box, matching the focus disc |
| Primary icon colour | **not retrievable** — all three asset downloads returned `Error getting image` | `shade-01` | `--color-on-primary` | `#FFFFFF` | AI inference, confirmed by the student | 4.73:1 on `primary` (computed by `--prepare`) |
| Shape | `rounded-[20px]` on 40×40; `rounded-[100px]` on the 44×44 focus root | — | `--radius-full` | `9999px` | equivalent — both are fully round | |
| Sizes | L 40×40, S 28×28 | — | `--spacing` × 10 / × 7 | `40px` / `28px` | exact | matches the existing `lg` / `sm` |
| Icon box | 20×20 container, glyph ≈19×19 at L | — | `--spacing` × 5 | `20px` | exact | already the starter's `lg` icon slot |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: the root `#DDDDDD` and the inner disc are both 40×40 at 0,0 with the same radius, so the root is visible only where a state repaints it (Primary hover/pressed). The focus state's 2px gap shows the **parent** background, which is white in the source; the story canvas must therefore be white, and the gap must not be faked with a component colour.
- 같은 값의 후보가 여러 개일 때 선택 근거: `#EBEBEB` exists as `neutral-02`, `gray` and `secondary-focus`; `neutral-02` is used because it is the name declared by the part's own node. `#FFFFFF` exists as `shade-01` and `white`; `shade-01` is used for the same reason. `#D33753` exists as `palette-primary` and `primary-focus`; `palette-primary` is the approved source for `primary`.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: no new token is created. `secondary-hover`, `secondary-pressed`, `primary-focus`, `secondary-focus`, `gray`, `white` and `black` stay unused (§Q-06 and the token plan's orphan table).
- 토큰 생성 경로·검증 계획: complete — three `pnpm ds:figma` imports, `docs/plans/tokens.md` revision 1 approved, `--prepare` then `pnpm ds:apply-token-plan` run 2026-12-08, 16 roles at `human 1.00`.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgGroup / 393:9506 | `localhost:3845/assets/f867f5199e189f3eed80de0769197dc2dd518fad.svg`, copied inline in the facts file | 19×19, viewBox `0 0 19 19`, 2 paths, `stroke="#222222"`, `stroke-width="1.5"`, `fill="none"`, no rotation | Default L Secondary | not used elsewhere | source read |
| 854703…svg / 414:1896 and others | `localhost:3845/assets/85470359181b74c8d193af53565927cb43ebd814.svg` | unknown | Primary variants | — | **download failed 3×** — `Error getting image` |
| 320c9f…svg / 393:9502 | `localhost:3845/assets/320c9f72c5034634ef8cf8874bfeb8f24788f43a.svg` | unknown | Focus L Secondary | — | **download failed** |
| b8956f…svg / 414:1924 | `localhost:3845/assets/b8956f3148fde15124a28f77dabb9fe6b06ca422.svg` | unknown | Focus L Primary | — | **download failed** |
| chevron / S variants | 5 asset URLs | `Chevron left` 12×12 at 8,8 (11.4×11.4 at 8.3,8.3 pressed) | all S variants | — | out of scope (S is excluded) |

- Decision (student, 2026-12-08): Q: The Figma icon SVGs will not download. What should the stories use for the icon slot? → A: "Use the kit's Icon part in the stories" (chosen in chat). The stories therefore render `<Icon name="…" />` through the existing `icon` prop. `Icon` is an approved starter part whose own plan documents `<Icon name="search" />` inside `IconButton` as the intended assembly.
- Recorded deviation: the story glyph is **not** the Figma avatar. The component itself is unaffected because the icon is a caller-supplied slot, not part markup. No icon is drawn, substituted with a look-alike, or placeholdered. If the student later exports the avatar to `my-assets/icons/`, its exact geometry replaces the story glyph in a new revision.
- The avatar's `stroke="#222222"` is monochrome, so `currentColor` driven by `--color-text` / `--color-on-primary` is the correct binding for any future copy of it.

## 8. 공개 API와 실제 기능

Student decision 2026-12-08: **keep the existing public API**. No prop is added, removed or renamed, and `IconButton.tsx` is not edited.

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | `IconButton.tsx:6` | `"primary"` default; `primary\|secondary\|ghost\|danger` | Figma `Type=Primary` → `primary`, `Type=Secondary` → `secondary`. `ghost`/`danger` have no Figma specimen and keep the starter's colours, changing only shape. | — | confirmed (chosen in chat) |
| `size` | `IconButton.tsx:8` | `"md"` default; `sm\|md\|lg` | Figma `S` 28×28 → `sm`; `L` 40×40 → `lg`. `md` 32px unchanged. | — | confirmed (chosen in chat) |
| `label` | `IconButton.tsx:14-18` | required `string` | → `aria-label` and `title`. Unchanged. | supplies the accessible name | confirmed (chosen in chat) |
| `icon` / `children` | `IconButton.tsx:12,20` | `ReactNode` | Rendered inside `.ds-iconbutton__icon`; the stories pass the kit's `Icon`. Unchanged. | wrapper stays `aria-hidden` | confirmed (chosen in chat) |
| `onClick`, `disabled`, native attrs, `ref` | `IconButton.tsx:8,27-33` | native | Real `<button>`, `type="button"`, native `disabled`, `forwardRef`. Unchanged. | native Tab order and native disabled | confirmed (chosen in chat) |
| shape | Figma `rounded-[20px]` / `rounded-[100px]` | — | `border-radius: var(--radius-full)` for **every** variant | — | confirmed (chosen in chat): "Round for every variant" |
| states | Figma Default/Hover/Pressed/Focus/Disabled | — | `:hover`, `:active`, `:focus-visible`, `:disabled` — never state props | verified with a real pointer and real Tab | confirmed (chosen in chat) |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Five exact fills were not Figma variables: `#DDDDDD`, `#D3D3D3`, `#C2C2C2`, `#F7F7F7`, `#F2F2F2`. | bind them in Figma and re-import / map only the 3 existing colours | Q: How do you want to supply them? → A: "I'll bind them as Figma variables, then you re-import" (chosen in chat). Node 3326:597 supplied `secondary`, `secondary-hover`, `secondary-pressed`; `#F7F7F7`/`#F2F2F2` were never created and the Disabled variants are out of scope. | resolved |
| Q-02 | No solid brand red existed, so `primary`/`primary-hover`/`primary-active` could not be mapped. | declare solid reds / leave blocked | Q: What should those three roles use? → A: "I'll add solid red variables in Figma" (chosen in chat). Node 3326:597 supplied `#D33753`, `#D23755`, `#EB4C60` — exactly the values proposed from the gradient stops. | resolved |
| Q-03 | `danger`, `success`, `warning`, `info`, `text-secondary`, `text-disabled` had no colour, and all 16 roles are required. | add them in Figma / map from existing primitives / leave blocked | Q: What should they use? → A: "I'll add those 4 colors in Figma" (chosen in chat). Node 3330:602 supplied `text-secondary #717171`, `text-disable #B0B0B0`, `success #008A05`, `warning #E07912`; `danger`/`info` map to `palette-primary` as recorded AI proposals under Q: Do you accept the recommended role table? → A: "Use these roles" (AI proposal, chosen in chat). `docs/plans/tokens.md` revision 1 was approved and applied. | resolved |
| Q-04 | Focus ring geometry, and whether the root fill is ever visible. | read the variant facts files | Resolved by reading 414:1896, 393:9502 and 402:69 — see §5 and §6. | resolved |
| Q-05 | The Primary and Focus icon SVGs were not copied into the facts file. | curl the asset URLs / export to `my-assets/icons/` / use the kit's Icon part | Q: What should the stories use for the icon slot? → A: "Use the kit's Icon part in the stories" (chosen in chat). Three curl attempts returned `Error getting image`; recorded as a failed read in §7 with the deviation noted. | resolved |
| Q-06 | The fixed 16-role list has no slot for a neutral surface-state ramp, so Secondary `:hover` `#D3D3D3` and `:active` `#C2C2C2` cannot be expressed; CSS may not reference a primitive (G1) or repurpose a text role as a background. | build only the expressible variants / escalate to the instructor / change the Figma design | Q: What do you want to do? → A: "Build the expressible variants only" (chosen in chat). `scope_nodes` narrows the part to 6 of 15 variants. Out-of-scope states keep the starter's existing rules untouched rather than being deleted or approximated. | resolved |
| Q-07 | Behaviour contract (§2) and token mapping (§6) are AI interpretations and may not be self-confirmed. | confirm / change | Q: Confirm the part's behaviour contract? → A: "Confirm all of it" (chosen in chat). Q: Confirm the token mapping for the 6 in-scope variants? → A: "Confirm this mapping" (chosen in chat). | resolved |

All questions are resolved, so `open_questions: 0` and `facts_complete: true`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | lg/secondary = 40×40 circle, `--color-surface-raised` `#EBEBEB`; lg/primary = `--gradient-icon-button-1`; **white story canvas** so the focus gap reads as in the source | real iframe + computed style + screenshot vs 393:9506 / 414:1896 | not run |
| 모든 상태·크기 | the 6 in-scope combinations at 40×40 (44×44 outer on focus); `sm`/`md`/`ghost`/`danger` keep the starter's look with the new round shape | Playwright real pointer hover/mousedown + real Tab after transitions; `userEvent` alone does not prove CSS | not run |
| 아이콘과 노출 조건 | the kit `Icon` renders inside `.ds-iconbutton__icon` at the `lg` slot size (`--spacing`×5 = 20px) and takes `currentColor` | DOM + computed colour + screenshot; the glyph deviation from Figma is recorded in §7 | not run |
| 클릭·입력·선택 등 기능 | `onClick` fires once; `type="button"` | Storybook `play` with `fn()` and a click assertion | not run |
| disabled / Tab / Focus | one Tab stop; `disabled` → no callback; ring outer edge 44px with no layout shift | real keyboard + `play` + measured `getBoundingClientRect` before/after focus | not run |
| Nested parts identity | none — no nested kit part in the implementation | n/a | confirmed absent in §4 |
| 공통 규칙 및 기존 사용처 | no hex or primitive literal in CSS, no `!important`, no `.ds-*` override from a parent, `IconButton.tsx` byte-identical | `pnpm ai:check IconButton`, `pnpm ai:verify IconButton`, `pnpm typecheck`, `pnpm ds:guard` (G1–G16) | not run |

No check has been run. Nothing above may be reported as passed until its command output is shown.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: 2026-12-08 — keep the existing public API (S→`sm`, L→`lg`, Primary→`primary`, Secondary→`secondary`); round for every variant; supply the missing colours as Figma variables; build only the expressible variants; use the kit's `Icon` part for the story glyph; confirm the behaviour contract and the token mapping.
- 승인한 revision: none yet.
- 구현 전에 남은 조건: read `docs/ai-component-workflow.md` and `docs/ai-design-system-spec.md`; the student chooses "Approve revision 1". Then edit `IconButton.css` and `IconButton.stories.tsx` only, and run the four commands in §10.

## 12. revision 2 변경 계약 (2026-12-08 — student request + `group 3.png`)

Revision 1 was implemented and approved. The student then sent `group 3.png` twice with explicit changes; those changes alter the approved appearance and scope, so they are collected here as revision 2, `review-required`, and nothing below is implemented until the student approves it.

- (a) **Default glyph in the component.** `IconButton.tsx` renders the exact Figma person glyph — asset `f867f5199e189f3eed80de0769197dc2dd518fad.svg`, both `path` `d` values copied unchanged, `stroke` switched to `currentColor` — whenever neither `icon` nor `children` is supplied. The public API is unchanged; `icon`/`children` still override. Evidence: `group 3.png` shows the person glyph on every L button in every state, including the Primary (white) and Focus columns, so the assets the check names as `imgGroup1` and `imgContainer` are the same geometry in other colours; colour follows `--color-on-primary` / `--color-text`. This is also the only way to clear the four `pnpm ai:check` findings, which demand the original paths inside `IconButton.tsx`.
- (b) **Three rows only.** The stories present exactly Primary, Secondary and Arrow; `ghost` and `danger` are removed from the presentation. They stay in the public API unchanged.
- (c) **Arrow row = the Figma S size** (`size="sm"`), with the student's colours, all of which map to existing roles: default `white` → `--color-bg`; hover `gray` → `--color-surface-raised`; pressed `gray` → `--color-surface-raised`; focus `white` + black outline → `--color-bg` + `--color-border-strong`; disabled `gray` → `--color-surface-raised`. The S variants are back in `scope_nodes` on this basis; their earlier exclusion was only because their colours were unknown, and the flattened-image finding no longer blocks them since the student supplied the fills by name.
- (d) **Secondary row colours** per the student: default `secondary` → `--color-border`; focus `secondary-focus` → `--color-surface-raised` with the `--color-border-strong` ring; disabled `white` → `--color-bg`. Hover `secondary-hover` `#D3D3D3` and pressed `secondary-pressed` `#C2C2C2` **remain out of scope**: no semantic role can hold them (fixed 16-role list, `ds.config.json`), and this was referred to the instructor on 2026-12-08. The starter's current hover/pressed rules stay untouched for those two states.
- (e) **Q-08 (resolved 2026-12-08): the chevron glyph.** The student exported `my-assets/icons/chevron.svg` (the message said `chevron-left.svg`; the file on disk is `chevron.svg`): width 6, height 11, viewBox `0 0 6 11`, a single path `d="M5.0947 9.53027L0.857196 5.29277C0.788486 5.22268 0.75 5.12843 0.75 5.03027C0.75 4.93212 0.788486 4.83787 0.857196 4.76777L5.0947 0.530273"`, `stroke-width="1.5"`, original `stroke="black"`. The arrow row copies this path unchanged and drives its colour with `currentColor`, since the source is monochrome. No glyph is drawn or substituted.
- 승인 상태: `review-required`, revision 2, `open_questions: 1`. Implementation waits for the chevron export and for the student to choose "Approve revision 2". (Both happened on 2026-12-08: the chevron landed as `my-assets/icons/chevron.svg` and revision 2 was approved and implemented.)

## 13. revision 3 변경 계약 (2026-12-08 — student: "for secondary, default is light gray, hover and pressed is dark grey")

- (a) Secondary `:hover` background becomes the newly **declared** semantic role `--color-secondary-hover` (`#D3D3D3`) and `:active` becomes `--color-semantic-secondary-pressed` (`#C2C2C2`). Both arrived on 2026-12-08 from the student's `semantic/`-prefixed Figma variables (`Added: semantic/Secondary-hover, semantic/semantic/Secondary-pressed`; tiers semantic 16 → 18). The import hook instructed not to modify `docs/plans/tokens.md`, and none is needed: these are declared roles, not AI proposals.
- (b) The existing combined rule `.ds-iconbutton--secondary:hover, .ds-iconbutton--ghost:hover { background: var(--color-surface); … }` is split so `ghost` keeps `--color-surface` and only `secondary` takes the new roles. The `sm` (arrow row) overrides keep their higher specificity, so the arrow row's gray hover/pressed are unaffected.
- (c) Naming note: the pressed variable was created with a doubled prefix (`semantic/semantic/Secondary-pressed`), so its CSS name is `--color-semantic-secondary-pressed`. If the student renames it in Figma later, the CSS reference follows in a later revision.
- (d) Unchanged and already matching the student's spec: default `--color-border` (`#DDDDDD`), focus `--color-surface-raised` disc + `--color-border-strong` ring, disabled `--color-bg`.
- 미확정: none. `facts_complete: true`, `open_questions: 0`.
- 승인 상태: `review-required`, revision 3. Implementation waits for the student to choose "Approve revision 3".
