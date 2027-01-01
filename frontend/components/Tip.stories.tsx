import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Tip } from "./Tip";

const meta = { component: Tip } satisfies Meta<typeof Tip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: { text: "It's a tip!" },
    render: (args) => (
        <section>
            <h3>Yo yo what up</h3>
            <p>
                What's this? <Tip {...args} />
            </p>
        </section>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("this?")).toBeInTheDocument();
        await userEvent.click(canvas.getByRole("img"));
        await expect(canvas.getByText("a tip!")).toBeVisible();
    },
};
