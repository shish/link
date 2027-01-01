import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Page } from "./Page";

const meta = { component: Page } satisfies Meta<typeof Page>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        title: "Foo",
        children: (
            <section>
                <h3>Bar</h3>
                <p>hello</p>
            </section>
        ),
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("- Foo"),
        ).toBeInTheDocument();
    },
};
