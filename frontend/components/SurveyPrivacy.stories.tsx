import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import type { SurveyViewFragment } from "../gql/graphql";
import { SAVE_RESPONSE, SurveyPrivacy } from "./SurveyPrivacy";

const survey: SurveyViewFragment = {
    id: 1,
    name: "Test Name",
    description: "Test Description",
    longDescription: "Test Long Description",
    owner: { username: "Shish" },
    questions: [],
};
const response = { id: 1, privacy: "FRIENDS" as const, answers: [] };
const meta = { component: SurveyPrivacy } satisfies Meta<typeof SurveyPrivacy>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ExistingResponse: Story = {
    args: { survey, response },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Copy to clipboard"),
        ).toBeInTheDocument();
    },
};

export const NewResponse: Story = {
    args: { survey, response: null },
    parameters: {
        mocks: [
            {
                request: {
                    query: SAVE_RESPONSE,
                    variables: {
                        surveyId: 1,
                        response: { privacy: "FRIENDS" },
                    },
                },
                result: {
                    data: {
                        saveResponse: {
                            id: 22,
                            privacy: "FRIENDS",
                            answers: [],
                            __typename: "Response",
                        },
                    },
                },
            },
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const select = canvas.getByRole("combobox");
        await expect(select.querySelectorAll("option")).toHaveLength(4);
        await expect(
            canvas.queryByText("Copy to clipboard"),
        ).not.toBeInTheDocument();
        await userEvent.selectOptions(select, "FRIENDS");
        await expect(canvas.getByText("Copy to clipboard")).toBeInTheDocument();
    },
};
