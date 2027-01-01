import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import type { SurveyViewFragment } from "../gql/graphql";
import { SurveyDescription } from "./SurveyDescription";

const survey: SurveyViewFragment = {
    id: 1,
    name: "Test Name",
    description: "Test Description",
    longDescription: "Test Long Description",
    owner: { username: "Shish" },
    questions: [],
};
const meta = { component: SurveyDescription } satisfies Meta<
    typeof SurveyDescription
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: { survey },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Created by Shish"),
        ).toBeInTheDocument();
    },
};
