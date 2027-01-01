import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { LogIn } from "./Login";

const meta = { component: LogIn } satisfies Meta<typeof LogIn>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Log In"),
        ).toBeInTheDocument();
    },
};
