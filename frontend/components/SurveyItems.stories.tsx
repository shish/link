import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { GET_SURVEYS, SurveyItems } from "./SurveyItems";

const meta = { component: SurveyItems } satisfies Meta<typeof SurveyItems>;
export default meta;
type Story = StoryObj<typeof meta>;

const empty = {
    request: { query: GET_SURVEYS, variables: {} },
    result: { data: { surveys: [] } },
    maxUsageCount: 2,
};

const surveys = {
    request: { query: GET_SURVEYS, variables: {} },
    result: {
        data: {
            surveys: [
                {
                    id: 2,
                    name: "Fun",
                    description: "Bored with friends; what should we do?",
                    stats: {
                        unansweredQuestions: 10,
                        friendResponses: 13,
                        otherResponses: 22,
                        __typename: "SurveyStats",
                    },
                    __typename: "Survey",
                },
                {
                    id: 3,
                    name: "Music",
                    description:
                        "If we're driving together, what goes on the stereo?",
                    stats: {
                        unansweredQuestions: 0,
                        friendResponses: 12,
                        otherResponses: 36,
                        __typename: "SurveyStats",
                    },
                    __typename: "Survey",
                },
                {
                    id: 6,
                    name: "Pets",
                    description: "What type of pet should we get?",
                    stats: {
                        unansweredQuestions: 0,
                        friendResponses: 0,
                        otherResponses: 0,
                        __typename: "SurveyStats",
                    },
                    __typename: "Survey",
                },
            ],
        },
    },
    maxUsageCount: 2,
};

export const Empty: Story = {
    parameters: { mocks: [empty] },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Lists"),
        ).toBeInTheDocument();
    },
};

export const WithSurveys: Story = {
    parameters: { mocks: [surveys] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("what should we do")).toBeInTheDocument();
        await expect(canvas.queryByText("()")).not.toBeInTheDocument();
    },
};
