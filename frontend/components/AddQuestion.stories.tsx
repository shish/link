import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { AddQuestion } from "./AddQuestion";

const meta = { component: AddQuestion } satisfies Meta<typeof AddQuestion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        survey: {
            id: 42,
            name: "Test Name",
            description: "Test Description",
            longDescription: "Test Long Description",
            owner: { username: "Shish" },
            questions: [],
        },
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Add Question"),
        ).toBeInTheDocument();
    },
};
