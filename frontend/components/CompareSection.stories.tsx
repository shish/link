import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { CompareSection } from "./CompareSection";

const meta = { component: CompareSection } satisfies Meta<
    typeof CompareSection
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        section: "Test Section",
        comparisons: [
            {
                section: "Food",
                order: 42,
                text: "Cake",
                flip: null,
                mine: "WANT",
                theirs: "WILL",
            },
            {
                section: "Food",
                order: 43,
                text: "Pie",
                flip: null,
                mine: "WILL",
                theirs: "WANT",
            },
            {
                section: "Food",
                order: 44,
                text: "Pastry",
                flip: null,
                mine: "WANT",
                theirs: "WANT",
            },
            {
                section: "Food",
                order: 45,
                text: "Cooking Eggs",
                flip: "Eating Eggs",
                mine: "WANT",
                theirs: "WILL",
            },
            {
                section: "Food",
                order: 46,
                text: "Cooking Bacon",
                flip: "Eating Bacon",
                mine: "WILL",
                theirs: "WANT",
            },
            {
                section: "Food",
                order: 47,
                text: "Cooking Cheese",
                flip: "Eating Cheese",
                mine: "WANT",
                theirs: "WANT",
            },
        ],
    },
    render: (args) => (
        <section>
            <CompareSection {...args} />
        </section>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(/want/i),
        ).toBeInTheDocument();
    },
};
