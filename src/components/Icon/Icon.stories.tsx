import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { IconButton } from "../IconButton";
import { Icon } from "./Icon";
import type { IconName, IconSize, IconTone, IconProps } from "./Icon";

const names: IconName[] = ["add", "close", "search"];
/* Revision 3: the six student Figma glyphs, approved vectors in my-assets/icons. */
const studentNames: IconName[] = ["typeprofile", "typemenu", "typesearch", "typeredirect", "typeprevious", "typenext"];
const sizes: IconSize[] = ["sm", "md", "lg"];
const tones: IconTone[] = ["inherit", "default", "secondary"];
const rootRef = createRef<SVGSVGElement>();
const onClick = fn();
const onDisabledClick = fn();

const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { name: "add" },
  argTypes: {
    name: { control: "inline-radio", options: [...names, ...studentNames] },
    size: { control: "inline-radio", options: sizes },
    tone: { control: "inline-radio", options: tones },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Per-name source geometry: the three adopted 16x16 glyphs and the six student 24x24 glyphs
    (my-assets/icons, revision 3). Paths and stroke widths are copied from the sources unchanged. */
const geometry: Record<IconName, { viewBox: string; d: string[]; strokeWidth: string; linecap: boolean }> = {
  add: { viewBox: "0 0 16 16", d: ["M8 3v10M3 8h10"], strokeWidth: "1.6", linecap: true },
  close: { viewBox: "0 0 16 16", d: ["M4 4l8 8M12 4l-8 8"], strokeWidth: "1.5", linecap: true },
  search: { viewBox: "0 0 16 16", d: ["M10.5 10.5L14 14"], strokeWidth: "1.5", linecap: true },
  typeprofile: {
    viewBox: "0 0 24 24",
    d: [
      "M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",
      "M19.8451 19.215C18.6601 17.1075 16.6501 15.54 14.2501 14.9175V14.3775C15.5926 13.5975 16.5001 12.1575 16.5001 10.5C16.5001 8.0175 14.4826 6 12.0001 6C9.51756 6 7.50006 8.0175 7.50006 10.5C7.50006 12.165 8.40756 13.605 9.75006 14.3775V14.9175C7.38006 15.5325 5.37756 17.07 4.18506 19.1475",
    ],
    strokeWidth: "1.5",
    linecap: false,
  },
  typemenu: { viewBox: "0 0 24 24", d: ["M2 11.7143H22M2 17.4286H22M2 6H22"], strokeWidth: "1.5", linecap: false },
  typesearch: {
    viewBox: "0 0 24 24",
    d: [
      "M14.9163 14.9163L21.1663 21.1663",
      "M17.0002 9.91681C17.0002 13.8289 13.8289 17.0002 9.91681 17.0002C6.00481 17.0002 2.8335 13.8289 2.8335 9.91681C2.8335 6.00481 6.00481 2.8335 9.91681 2.8335C13.8289 2.8335 17.0002 6.00481 17.0002 9.91681Z",
    ],
    strokeWidth: "1.5",
    linecap: false,
  },
  typeredirect: {
    viewBox: "0 0 24 24",
    d: ["M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21"],
    strokeWidth: "1.5",
    linecap: false,
  },
  typeprevious: {
    viewBox: "0 0 24 24",
    d: ["M16.5 22L6.74673 12.5833C6.58858 12.4276 6.5 12.2181 6.5 12C6.5 11.7819 6.58858 11.5724 6.74673 11.4167L16.5 2"],
    strokeWidth: "1.5",
    linecap: false,
  },
  typenext: {
    viewBox: "0 0 24 24",
    d: ["M6 2L16.7286 11.4167C16.9026 11.5724 17 11.7819 17 12C17 12.2181 16.9026 12.4276 16.7286 12.5833L6 22"],
    strokeWidth: "1.5",
    linecap: false,
  },
};

/** Checks the approved original's geometry and ARIA, and the standalone size and color worked out from tokens. */
async function checkIcon(element: SVGSVGElement, props: IconProps) {
  const { name, size = "md", tone = "inherit", decorative = true, label } = props;
  const source = geometry[name];
  await expect(element).toHaveAttribute("viewBox", source.viewBox);
  await expect(element).toHaveAttribute("fill", "currentColor");
  await expect(element).toHaveAttribute("focusable", "false");
  await expect(element).not.toHaveAttribute("tabindex");
  await expect(element).not.toHaveAttribute("transform");
  if (decorative) {
    await expect(element).toHaveAttribute("aria-hidden", "true");
    await expect(element).not.toHaveAttribute("role");
    await expect(element).not.toHaveAttribute("aria-label");
  } else {
    await expect(element).not.toHaveAttribute("aria-hidden");
    await expect(element).toHaveAttribute("role", "img");
    await expect(element).toHaveAccessibleName(label!);
  }
  const paths = element.querySelectorAll("path");
  await expect(paths).toHaveLength(source.d.length);
  for (const [index, path] of Array.from(paths).entries()) {
    await expect(path).toHaveAttribute("d", source.d[index]);
    await expect(path).toHaveAttribute("stroke", "currentColor");
    await expect(path).toHaveAttribute("stroke-width", source.strokeWidth);
    if (source.linecap) await expect(path).toHaveAttribute("stroke-linecap", "round");
    await expect(path).not.toHaveAttribute("transform");
    if (name === "search") {
      await expect(path).not.toHaveAttribute("fill");
    } else {
      await expect(path).toHaveAttribute("fill", "none");
    }
  }
  if (name === "search") {
    const circle = element.querySelector("circle")!;
    await expect(element.querySelectorAll("circle")).toHaveLength(1);
    for (const [attr, value] of Object.entries({ cx: "7", cy: "7", r: "4.5", stroke: "currentColor", "stroke-width": "1.5", fill: "none" })) {
      await expect(circle).toHaveAttribute(attr, value);
    }
  } else {
    await expect(element.querySelector("circle")).toBeNull();
  }
  const win = element.ownerDocument.defaultView!;
  const actual = win.getComputedStyle(element);
  const spacing = parseFloat(actual.getPropertyValue("--spacing"));
  const expectedSize = spacing * { sm: 3, md: 4, lg: 5 }[size];
  await expect(parseFloat(actual.width)).toBe(expectedSize);
  await expect(parseFloat(actual.height)).toBe(expectedSize);
  const probe = element.ownerDocument.createElement("span");
  probe.style.color = tone === "inherit" ? "inherit" : `var(--color-text${tone === "secondary" ? "-secondary" : ""})`;
  probe.style.backgroundColor = "var(--color-bg)";
  element.parentElement!.append(probe);
  try {
    await expect(actual.color).toBe(win.getComputedStyle(probe).color);
    await expect(win.getComputedStyle(element.ownerDocument.body).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
  }
  finally { probe.remove(); }
}

export const Default: Story = {
  render: (args) => <Icon {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("ds-icon") as unknown as SVGSVGElement;
    await expect(rootRef.current).toBe(element);
    await checkIcon(element, args);
    if (args.decorative !== false) await expect(canvas.queryByRole("img")).toBeNull();
  },
};

export const Close: Story = {
  args: { name: "close" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Search: Story = {
  args: { name: "search" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Assets: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {names.map((name) => <Icon key={name} {...args} name={name} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(3);
    for (const [index, name] of names.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, name });
  },
};

export const Sizes: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.map((size) => <Icon key={size} {...args} size={size} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, size] of sizes.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, size });
  },
};

export const Tones: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)", color: "var(--color-text-secondary)" }}>
    {tones.map((tone) => <Icon key={tone} {...args} tone={tone} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, tone] of tones.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, tone });
  },
};

export const Meaningful: Story = {
  args: { name: "search", decorative: false, label: "Search" },
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByRole("img", { name: args.label }) as unknown as SVGSVGElement;
    await checkIcon(element, args);
  },
};

/** 3 names × 3 sizes × 3 tones × 2 modes (decorative / meaningful). */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
    {names.flatMap((name) => sizes.flatMap((size) => tones.flatMap((tone) => [true, false].map((decorative) => (
      <div key={`${name}-${size}-${tone}-${decorative}`}>
        <Icon name={name} size={size} tone={tone} decorative={decorative} label={decorative ? undefined : `${name} ${size} ${tone}`} />
        {` ${name} / ${size} / ${tone} / ${decorative ? "decorative" : "meaningful"}`}
      </div>
    )))))}
  </div>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(54);
    await expect(canvas.getAllByRole("img")).toHaveLength(27);
    let index = 0;
    for (const name of names) for (const size of sizes) for (const tone of tones) for (const decorative of [true, false]) {
      await checkIcon(elements[index++] as unknown as SVGSVGElement, { name, size, tone, decorative, label: decorative ? undefined : `${name} ${size} ${tone}` });
    }
  },
};

/** Wrong input is checked in an isolated server render, so no error screen is left on the normal canvas. */
export const InputContract: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="add" />,
  play: async ({ canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, { name: "add" });
    const invalidNames = ["missing", "toString", "__proto__"];
    for (const name of invalidNames) {
      await expect(() => renderToStaticMarkup(<Icon name={name as IconName} />)).toThrow("name is not registered");
    }
    for (const label of [undefined, "", "   "]) {
      await expect(() => renderToStaticMarkup(<Icon name="search" decorative={false} label={label} />)).toThrow("non-empty label");
    }
    await expect(() => renderToStaticMarkup(<Icon name="add" label="중복 이름" />)).toThrow("label in decorative mode");
    await expect(() => renderToStaticMarkup(<Icon name="close" decorative={false} label="닫기" />)).not.toThrow();
  },
};

/** Uses only the existing public IconButton API. The slot size and color, click, Tab and disabled belong to the parent. */
export const WithIconButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.map((size) => <IconButton key={size} size={size} label={`Search ${size}`} icon={<Icon name="search" />} onClick={onClick} />)}
    <IconButton disabled label="Search (disabled)" icon={<Icon name="search" />} onClick={onDisabledClick} />
    <IconButton label="Next action" icon={<Icon name="add" />} onClick={onClick} />
  </div>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    onDisabledClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(5);
    await expect(canvas.queryByRole("img")).toBeNull();
    for (const [index, button] of buttons.entries()) {
      const svg = button.querySelector("svg")!;
      const slot = svg.parentElement!;
      const win = button.ownerDocument.defaultView!;
      const slotMultiples = [3, 4, 5, 4, 4];
      const expectedSize = parseFloat(win.getComputedStyle(button).getPropertyValue("--spacing")) * (slotMultiples[index] ?? 4);
      await expect(parseFloat(win.getComputedStyle(svg).width)).toBe(expectedSize);
      await expect(parseFloat(win.getComputedStyle(svg).height)).toBe(expectedSize);
      await expect(svg.getBoundingClientRect().width).toBe(slot.getBoundingClientRect().width);
      await expect(win.getComputedStyle(svg).color).toBe(win.getComputedStyle(button).color);
      await expect(button).toHaveAccessibleName(button.getAttribute("aria-label")!);
      await expect(svg).toHaveAttribute("aria-hidden", "true");
      await expect(svg).not.toHaveAttribute("tabindex");
      await userEvent.click(button);
    }
    await expect(onClick).toHaveBeenCalledTimes(4);
    await expect(onDisabledClick).not.toHaveBeenCalled();
    await expect(buttons[3]).toBeDisabled();
    buttons[0]!.focus();
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[2]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[4]).toHaveFocus();
  },
};

/** Revision 3: the six student glyphs from my-assets/icons, geometry checked against the sources. */
export const StudentGlyphs: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {studentNames.map((name) => <Icon key={name} {...args} name={name} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(6);
    for (const [index, name] of studentNames.entries()) {
      await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, name });
    }
  },
};

/** Revision 3: the six student glyphs as IconButton content through the existing icon prop. */
export const WithIconButtonStudentGlyphs: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {studentNames.map((name) => <IconButton key={name} variant="ghost" label={name} icon={<Icon name={name} />} onClick={onClick} />)}
  </div>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(6);
    for (const button of buttons) {
      const svg = button.querySelector("svg")!;
      await expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
      await expect(svg).toHaveAttribute("aria-hidden", "true");
      await expect(button).toHaveAccessibleName(button.getAttribute("aria-label")!);
      await userEvent.click(button);
    }
    await expect(onClick).toHaveBeenCalledTimes(6);
  },
};
