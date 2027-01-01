import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import type { SurveyViewFragment } from "../gql/graphql";
import { SurveyQuestions } from "./SurveyQuestions";

const survey: SurveyViewFragment = {
    id: 1,
    name: "Test Name",
    description: "Test Description",
    longDescription: "Test Long Description",
    owner: { username: "Shish" },
    questions: [
        {
            id: 1,
            section: "Sweet",
            order: 1,
            text: "Cake Baking",
            flip: "Cake Eating",
            extra: null,
        },
        {
            id: 2,
            section: "Sweet",
            order: 2,
            text: "Chocolate",
            flip: null,
            extra: null,
        },
        {
            id: 3,
            section: "Savory",
            order: 1,
            text: "Pizza Cooking",
            flip: "Pizza Eating",
            extra: null,
        },
        {
            id: 4,
            section: "Savory",
            order: 2,
            text: "Pasta",
            flip: null,
            extra: null,
        },
    ],
};
const meta = { component: SurveyQuestions } satisfies Meta<
    typeof SurveyQuestions
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: { survey, response: { id: 1, privacy: "FRIENDS", answers: [] } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Savory")).toBeInTheDocument();
        await expect(canvas.getByText("Page 1/2")).toBeInTheDocument();
    },
};
