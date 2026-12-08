/* @ds-generated cdb47e7dc12c5b50 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: IconButton (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Icon } from "../Icon";
import type { IconName } from "../Icon";
import { IconButton } from "./IconButton";

/* The three categories of group 3.png. The component's default glyph is the Figma person at every
   size; the Arrow row passes the exported chevron explicitly so it shows at sm, md and lg.
   Ghost and danger stay in the public API but are not part of this sheet. */
/* my-assets/icons/chevron.svg — the student's export of the Figma S-size chevron, path unchanged.
   Passed explicitly so the Arrow row shows it at every size in the Matrix. */
const chevronIcon = (
  <svg viewBox="0 0 6 11" fill="none" aria-hidden="true">
    <path
      d="M5.0947 9.53027L0.857196 5.29277C0.788486 5.22268 0.75 5.12843 0.75 5.03027C0.75 4.93212 0.788486 4.83787 0.857196 4.76777L5.0947 0.530273"
      strokeWidth="1.5"
      stroke="currentColor"
    />
  </svg>
);

const rows = [
  { key: "primary", name: "Primary", variant: "primary", size: "lg", icon: undefined },
  { key: "secondary", name: "Secondary", variant: "secondary", size: "lg", icon: undefined },
  { key: "arrow", name: "Arrow", variant: "secondary", size: "sm", icon: chevronIcon },
] as const;

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    /* Figma 393:9502 · 414:1924 — the focus ring leaves a gap that shows the parent background,
       and that background is white in the source. Preview only: this value never moves into the
       component CSS. */
    backgrounds: {
      default: "figma-canvas",
      values: [{ name: "figma-canvas", value: "#FFFFFF" }],
    },
  },
  /* size "lg" is the Figma L size, so the stories render at the source scale. */
  args: { label: "Open profile", variant: "primary", size: "lg", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    icon: { control: false },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Arrow: Story = {
  args: { variant: "secondary", size: "sm", label: "Back", icon: chevronIcon },
};

/** Figma 393:9502 · 414:1924 — Focus is keyboard-only, so it is reached with a real Tab.
    The ring is drawn with outline, which paints outside the border box: the button must keep
    its own size, so focusing never shifts layout. */
export const Focus: Story = {
  args: { variant: "secondary" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-iconbutton");
    const view = canvasElement.ownerDocument.defaultView;
    if (!view) throw new Error("IconButton Focus story: no window available");

    const before = button.getBoundingClientRect();
    await userEvent.tab();
    await expect(button).toHaveFocus();

    const after = button.getBoundingClientRect();
    expect(after.width).toBe(before.width);
    expect(after.height).toBe(before.height);

    const styles = view.getComputedStyle(button);
    const tokens = view.getComputedStyle(canvasElement.ownerDocument.documentElement);
    expect(styles.outlineStyle).toBe("solid");
    expect(styles.outlineWidth).toBe(tokens.getPropertyValue("--border-width-thick").trim());
  },
};

/** group 3.png — the sheet itself: three categories as rows, five states as columns left to
    right: Default, Hover, Pressed, Focus, Disabled.
    Hover, Pressed and Focus are interaction states, so they are never pinned as static looks:
    hover the second column, hold the pointer down on the third, Tab into the fourth.
    Only Disabled is a real persistent attribute. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => {
    const columns = ["Default", "Hover", "Pressed", "Focus", "Disabled"];
    const caption = { fontSize: "var(--text-body-2)", color: "var(--color-text-secondary)" };
    return (
      <div style={{ display: "grid", gap: 24 }}>
        {rows.map((row) => (
          <div key={row.key} style={{ display: "grid", gap: 8 }}>
            <span style={caption}>{row.name}</span>
            <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
              {columns.map((state) => (
                <div key={state} style={{ display: "grid", gap: 8, justifyItems: "center" }}>
                  <IconButton {...args} variant={row.variant} size={row.size} icon={row.icon} disabled={state === "Disabled"} />
                  <span style={caption}>{state}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
};

/* Figma 의 State variant(hover, active, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다.
   The Focus and States stories above are the sanctioned exceptions: they move real keyboard
   focus or rely on real pointer interaction, and never pin a hover/active look as a static story. */

/* Icon plan revision 3: the six student glyphs from my-assets/icons, used as IconButton content
   through the existing icon prop. IconButton itself is unchanged. */
const glyphNames: IconName[] = ["typeprofile", "typemenu", "typesearch", "typeredirect", "typeprevious", "typenext"];

export const StudentGlyphs: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16 }}>
      {glyphNames.map((name) => (
        <IconButton key={name} {...args} variant="ghost" label={name} icon={<Icon name={name} />} />
      ))}
    </div>
  ),
};
