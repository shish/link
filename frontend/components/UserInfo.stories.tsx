import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { UserInfo } from "./UserInfo";

const meta = { component: UserInfo } satisfies Meta<typeof UserInfo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Mochael"),
        ).toBeInTheDocument();
    },
};
