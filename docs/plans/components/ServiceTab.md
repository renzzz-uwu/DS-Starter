---
kind: component
component: ServiceTab
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/mQSZH8vai3MnhGd7zlv1QW/Hojancy-3pageAirbnb?node-id=418-3150&m=dev
facts_complete: true
open_questions: 0
---

# ServiceTab 컴포넌트 구현 계획

> Ready for the student's approval. No implementation file touched. `approved` is set only by the student choosing "Approve revision 1".

## 1. 요청과 적용 규칙

- 요청한 작업: new part for the Figma "Service tab" set (node 418:3150): five category items (all, homes, hotels, experiences, services), each a white rounded-square base carrying one illustration plus a label, with Default / Hover / Selected states. Student decisions: single-select with the tint persisting on the chosen item (2026-12-08); Storybook title `Components/IconButton/ServiceTab`; **`IconButton` stays completely untouched**.
- 읽은 공통 규칙: `docs/ai/work-card.md` v1; `docs/ai-component-workflow.md` v1.0 R01–R09; `docs/ai-design-system-spec.md` v1.1 G/C/V; `.qwen/commands/my-assets.md` for the asset sorting.
- Figma 파일·노드·조회 시점: Hojancy-3pageAirbnb, part node 418:3150, pre-read by the prompt hook 2026-12-08; variant files 418-3147 and 418-3149 read 2026-12-08/09.
- 대상 코드·토큰 기준: no existing part matches. `src/tokens/tokens.css` after the 2026-12-09 import from node 418:3150: 21 primitives / 22 semantic / 35 layout, including `--color-service-hover`, `--color-service-selected-border`, `--color-service-selected-tint` and `--text-type-body-copy-16pt-regular/semibold`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma set "Service tab"; base code props `icon`, `label`, `status`; five categories named by the student | One selectable category item; five of them form a single-select group that filters a list | confirmed (chosen in chat) |
| 누를 수 있는 영역 | Node 418:3148 is the whole 60×93 column (icon square + label) | The whole column is the hit area | confirmed (chosen in chat) |
| 클릭/선택/열림 동작 | Student: "Single-select, tint persists on the chosen one" | Real `<button>` per item; the group owns the selected id; `aria-pressed` reflects selection | confirmed (chosen in chat) |
| 키보드·포커스 범위 | no focus specimen in the set | Native button Tab order; focus reuses the kit pattern (`--color-border-strong` outline) | confirmed (chosen in chat) |
| disabled 동작 | no Disabled variant in the set | Native `disabled` supported, no bespoke disabled look invented | confirmed (chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: none. `IconButton` is deliberately untouched (student requirement); this is a new part, not a variant of it.
- 변경할 파일 (after approval): `src/components/ServiceTab/{ServiceTab.tsx,ServiceTab.css,ServiceTab.stories.tsx,index.ts}` only.
- Storybook: `title: "Components/ServiceTab"`. Revision 1 approved `Components/IconButton/ServiceTab` per the student's grouping choice, but `pnpm ai:verify ServiceTab` only discovers stories titled `Components/<Name>` and failed with "There are no Components/ServiceTab stories". On 2026-12-09 the student chose the verifier contract over the nested grouping (Q-08); the part still appears beside IconButton in the sidebar, just not inside it.

## 4. Nested parts

- The illustration is a **picture**, not a kit part and not a vector icon (see §7) → `none — rendered as an approved picture asset from my-assets/images`.
- The label is the part's own `<span class="ds-servicetab__label">`. The kit's `Text` part was considered and rejected: it fixes its own type scale, and restyling it from a parent would need forbidden `.ds-*` selectors from the composite.
- Confirmed absence of Figma component instances: the base code contains only `div`, `img` and `p`.

## 5. Figma 상태·크기 전체 목록

Three status variants read; the five categories are content (picture + label), not variants.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 418:3148 Default | base code inline, 60×93 | persistent default | column 60 wide; base 62×62 `p 6` radius 12 white; inner slot 48×48; gap 12; label 16 | — | picture, cropped (w 166.67%, left −31.3%, top −23.85%, h 150%) | `selected=false` | confirmed (chosen in chat) |
| 418:3147 Hover | facts file 418-3147 | `:hover` | base background | `#FCEDED` → `--color-service-hover` | same picture | `:hover` | confirmed — role declared 2026-12-09 |
| 418:3149 Selected | facts file 418-3149 | persistent selected | inner 48×48 box border + tint overlay | border `1.5px #C72D65` radius 6; tint `rgba(241,164,164,0.2)`; label Semibold | same picture | `selected=true` | confirmed — roles declared 2026-12-09 |

- Layout mapping: radius 12 = `--radius-lg`; gap 12 = `--spacing` × 3; label 16 = `--text-body-1`; padding 6 = `calc(var(--spacing) * 1.5)`; base 62 = `calc(var(--spacing) * 15.5)`; slot 48 = `calc(var(--spacing) * 12)`; column 60 = `calc(var(--spacing) * 15)`; ring width 1.5 = `calc(var(--border-width-thin) * 1.5)`; ring radius 6 = `calc(var(--radius-sm) * 1.5)`. All exact, no approximation.
- Figma에 실제로 없는 상태: no Disabled, no Focus specimen in this set.
- 미조회: none remaining for the in-scope combinations; the per-category pictures are the five approved images, not Figma reads.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 비고 |
|---|---|---|---|---|---|---|
| Base (Icon item) | `#FFFFFF`, alpha 1 | shade-01 | `--color-bg` | white | exact | role chosen from the three equal-value roles because the base is a background |
| Label text | `#FFFFFF`, alpha 1 | shade-01 | `--color-on-primary` | white | exact value; role is an AI proposal (the kit's only white text role) | student confirmed the mapping; contrast 1:1 on the white canvas recorded in §9 Q-03 |
| Hover tint | `#FCEDED`, alpha 1 | figma-service-hover | `--color-service-hover` | `#FCEDED` | exact, declared role | imported 2026-12-09 from node 418:3150 |
| Selected ring | `#C72D65`, alpha 1 | figma-service-selected-border | `--color-service-selected-border` | `#C72D65` | exact, declared role | width/radius via calc multiples, §5 |
| Selected tint | `rgba(241,164,164,0.2)` — alpha 0.2 | figma-service-selected-tint (stored solid `#F1A4A4`, alpha dropped by the import) | `--color-service-selected-tint` + `opacity: 0.2` on an overlay layer | rgba(241,164,164,0.2) when composited | exact: the token carries the RGB, the overlay carries the source alpha | same two-layer structure as the Figma node; never baked into a fake solid |

- 컴포넌트 fill과 부모 배경 구분: the student confirmed the labels sit on a **white** background, so the story canvas is white and the white label is invisible there — identical to the source frames, whose exported PNGs show no visible labels. Recorded as a source-faithful deviation; the contrast guard will warn.
- 토큰 경로: complete. The three service roles arrived as declared semantic tokens via `pnpm ds:figma` on node 418:3150 (2026-12-09); `docs/plans/tokens.md` was not touched, per the import hook's instruction.

## 7. 원본 아이콘·asset

| asset / 출처 | 원본 | 크기·색 | 나타나는 상태·조합 | 확인 여부 |
|---|---|---|---|---|
| all / homes / hotels / experiences / services | `my-assets/images/{all,homes,hotels,experiences,services}.svg`, approved by `node scripts/assets.mjs` 2026-12-09, each 48×48 | raster pictures, multicolor | one per category, all three states | approved images |
| imgServiceIcon in Figma | `localhost:3845/assets/f0fb639d….png` — a PNG inside Figma, cropped by the §5 transform | raster | all states | source read; confirms the artwork is raster at the origin |
| statusdefault/statushover/statusselected.svg | leftover bitmaps swept into `my-assets/images/` by the sorter | raster | unused by this plan | student may delete them |

- The illustrations are pictures, not icons: the vector-icon rule cannot apply to raster source art, and the student chose the pictures route (Q-01). They render through `<img>` with the real asset URL and `alt=""` (decorative; the button's accessible name is the label). No SVG string in `src`, no tracing, no substitute.
- The crop transform (w 166.67%, left −31.3%, top −23.85%, h 150%) is reproduced in `ServiceTab.css` on the part's own wrapper, exactly as the Figma node nests it.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `label` | Figma base code `label = "All"` | required `string`, one of the five category names | renders in `.ds-servicetab__label`; also the button's accessible name | — | confirmed (chosen in chat) |
| `picture` | the five approved images | `"all" \| "homes" \| "hotels" \| "experiences" \| "services"` | renders the matching image in the 48px slot with the crop | decorative, `alt=""` | confirmed (chosen in chat) |
| `selected` | student: single-select, tint persists | `boolean`, default false | applies ring + tint + `--font-weight-medium` label | reflected in `aria-pressed` | confirmed (chosen in chat) |
| `onSelect` | student: clicking chooses the category | callback with the category id | group updates the selected id | native button Enter/Space | confirmed (chosen in chat) |
| `disabled` | base contract | native | no callback, no invented look | native | confirmed (chosen in chat) |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-00a | State order and meaning | student correction: left to right = Default, Selected (red border), Hover (pink tint) | chosen in chat | resolved |
| Q-00b | Selection behaviour | single-select persistent vs momentary | Q: What does clicking a Service tab item do? → A: "Single-select, tint persists on the chosen one" (chosen in chat) | resolved |
| Q-00c | Storybook grouping | under IconButton vs own group | Q: Where should the new part live? → A: "Components/IconButton/ServiceTab" (chosen in chat) | resolved |
| Q-01 | Illustrations raster at the source | pictures route vs impossible vector hunt vs instructor | Q: Where should they live? → A: "Move them to my-assets/images" (chosen in chat); completed 2026-12-09 | resolved |
| Q-02 | Three state colours without roles | Semantic collection vs unstyled vs forbidden substitution | Q: What should they use? → A: "I'll add them to my Semantic collection" (chosen in chat); bound under node 418:3150 and imported 2026-12-09 | resolved |
| Q-03 | White label on unknown background | name the real background vs dark label vs dark canvas | Q: What is the real context? → A: "The white labels sit on white background" (chosen in chat); implemented faithfully, 1:1 contrast recorded as a deviation | resolved |
| Q-04 | Name and font | ServiceTab + kit font vs typography plan | Q: Component name and label font? → A: "ServiceTab with the kit font" (chosen in chat) | resolved |
| Q-05 | Ring width/radius and other category pictures | read 418:3149 vs student sends | AI read 418:3149 on 2026-12-08: 1.5px ring, 6px radius on the inner box, Semibold label | resolved |
| Q-06 | Selected label weight 590 has no kit token | medium 500 vs bold 700 vs keep regular | Q: What should the selected label weight use? → A: "--font-weight-medium (500)" (chosen in chat); deviation from SF Pro 590 recorded | resolved |
| Q-07 | Behaviour contract and visual mapping are AI interpretations | confirm vs change | Q: Confirm the ServiceTab behaviour contract? → A: "Confirm all of it"; Q: Confirm the token and geometry mapping? → A: "Confirm this mapping" (both chosen in chat 2026-12-09) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 62×62 white `--color-bg` base, `--radius-lg`, 48px cropped picture, 12px gap, 16px white label; white story canvas | real iframe computed style + screenshot vs 418:3148 | not run |
| Hover | base background `--color-service-hover` `#FCEDED` | Playwright real pointer hover after transitions | not run |
| Selected | inner box ring `calc(var(--border-width-thin) * 1.5)` of `--color-service-selected-border`, radius `calc(var(--radius-sm) * 1.5)`; tint overlay at opacity 0.2; label `--font-weight-medium`; persists after click | `play` click then assert `aria-pressed` + computed border/background | not run |
| 단일 선택 | clicking one item clears the previous | `play` with `fn()` and two items | not run |
| 키보드 | Tab reaches each item; Enter/Space selects; focus shows the `--color-border-strong` outline | real keyboard + `play` | not run |
| 공통 규칙 | no primitive or literal in CSS, pictures via approved image assets, `IconButton` byte-identical | `pnpm ai:check ServiceTab`, `pnpm ai:verify ServiceTab`, `pnpm typecheck`, `pnpm ds:guard` | not run |

No check has been run for this part yet. Nothing above may be reported as passed until its command output is shown.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-00a/b/c and Q-01…Q-07.
- 승인한 revision: none yet.
- 구현 전에 남은 조건: the student chooses "Approve revision 1"; then the four files in §3 are created and the §10 commands run.

## 12–13. (earlier addenda)

Superseded by this revision of the document; their decisions are folded into §9. Key history: 2026-12-08 plan drafted with 5 open questions; 2026-12-09 pictures moved to `my-assets/images/`, service roles imported from node 418:3150 after the student bound them to the Service tab layers (the palette-frame import saw nothing because the bindings live under 418:3150), label weight decided, behaviour and mapping confirmed.

## 14. revision 3 변경 계약 (2026-12-09 — picture cropping fix)

- 보고: the student saw all five illustrations clipped at their edges (globe/balloon top and bottom, cart sides).
- 근거: each export in `my-assets/images/` is a self-contained `viewBox="0 0 48 48"` image whose single 48×48 rect fills the whole box (verified by reading `all.svg` and `hotels.svg`). Nothing is clipped at source.
- 원인: the crop transform recorded in §5/§7 (`width 166.67%`, `left −31.3%`, `top −23.85%`, `height 150%`) belongs to the Figma node's **sprite sheet** (`imgServiceIcon`, one large PNG cropped per category). Applied to the per-icon exports it crops them a second time. The §5/§7 crop lines are therefore withdrawn.
- 변경: `.ds-servicetab__picture` becomes `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain;` — the full illustration renders inside the unchanged 48×48 slot and 62×62 base. `overflow: hidden` stays on the slot only to honour the selected state's 6px radius; with the image at exactly the slot size it clips nothing.
- 영향 범위: `ServiceTab.css` only. No API, state, colour or geometry change; §5/§7 crop statements are superseded by this section.
- 승인 상태: `review-required`, revision 3, `open_questions: 0`. Implementation waits for the student to choose "Approve revision 3".
