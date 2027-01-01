import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { CompareIntro } from "./CompareIntro";

const meta = { component: CompareIntro } satisfies Meta<typeof CompareIntro>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        response: {
            id: 1,
            survey: {
                id: 1,
                name: "TestName",
                longDescription: "TestLongDesc",
            },
            owner: null,
            comparison: [
                {
                    section: "TestSection",
                    order: 1,
                    text: "TestText",
                    flip: null,
                    mine: "WILL",
                    theirs: "WILL",
                },
            ],
        },
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(/Comparing your answers for/),
        ).toBeInTheDocument();
    },
};
