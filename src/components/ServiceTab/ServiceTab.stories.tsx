import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ServiceTab } from "./ServiceTab";
import type { ServiceTabPicture } from "./ServiceTab";

/* Figma 418:3150 — the five categories of the Service tab set, in the student's order. */
const categories: { picture: ServiceTabPicture; label: string }[] = [
  { picture: "all", label: "All" },
  { picture: "homes", label: "Homes" },
  { picture: "hotels", label: "Hotels" },
  { picture: "experiences", label: "Experiences" },
  { picture: "services", label: "Services" },
];

const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    /* The source frames sit on a white canvas and the label is white, exactly as in Figma:
       the label is invisible there by design. Preview only; never moved into the CSS. */
    backgrounds: {
      default: "figma-canvas",
      values: [{ name: "figma-canvas", value: "#FFFFFF" }],
    },
  },
  args: { label: "All", picture: "all", selected: false, onSelect: fn() },
} satisfies Meta<typeof ServiceTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  args: { picture: "all", label: "All" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-servicetab"));
    await expect(args.onSelect).toHaveBeenCalledWith("all");
  },
};

export const Selected: Story = {
  args: { picture: "homes", label: "Homes", selected: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-servicetab")).toHaveAttribute("aria-pressed", "true");
  },
};

/** The three Figma states side by side: Default, Hover (real pointer), Selected (persistent). */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const caption = { fontSize: "var(--text-body-2)", color: "var(--color-text-secondary)" };
    return (
      <div style={{ display: "flex", gap: 32 }}>
        {(["Default", "Hover", "Selected"] as const).map((state) => (
          <div key={state} style={{ display: "grid", gap: 8, justifyItems: "center" }}>
            <ServiceTab label="All" picture="all" selected={state === "Selected"} />
            <span style={caption}>{state}</span>
          </div>
        ))}
      </div>
    );
  },
};

/** The five categories as one single-select group: the ring and tint persist on the chosen item. */
function GroupDemo() {
  const [selected, setSelected] = useState<ServiceTabPicture>("all");
  return (
    <div style={{ display: "flex", gap: 24 }}>
      {categories.map((category) => (
        <ServiceTab
          key={category.picture}
          label={category.label}
          picture={category.picture}
          selected={selected === category.picture}
          onSelect={setSelected}
        />
      ))}
    </div>
  );
}

export const Group: Story = {
  parameters: { controls: { disable: true } },
  render: () => <GroupDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-servicetab");
    await userEvent.click(buttons[2] as HTMLElement);
    await expect(buttons[2] as HTMLElement).toHaveAttribute("aria-pressed", "true");
    await expect(buttons[0] as HTMLElement).toHaveAttribute("aria-pressed", "false");
  },
};

/* Figma 의 Hover 는 prop 이 아니다. CSS 의사클래스(:hover)가 처리하고, Selected 만 지속 상태라
   prop 으로 모델링한다. Hover 열은 실제 포인터로만 보인다. */
