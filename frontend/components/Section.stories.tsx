import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Section } from "./Section";

const meta = { component: Section } satisfies Meta<typeof Section>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        title: "Foo",
        children: (
            <>
                <h3>Title</h3>
                <p>hello</p>
            </>
        ),
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Title"),
        ).toBeInTheDocument();
    },
};
