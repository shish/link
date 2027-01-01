import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { OTHER_RESPONSES, OtherResponses } from "./OtherResponses";

const r1 = {
    id: 1,
    owner: { username: "demo-alice", isFriend: true, __typename: "User" },
    __typename: "Response",
};
const r2 = {
    id: 2,
    owner: { username: "demo-bob", isFriend: false, __typename: "User" },
    __typename: "Response",
};
const responseMock = (responses: object[]) => ({
    request: { query: OTHER_RESPONSES, variables: { surveyId: 1 } },
    result: { data: { survey: { responses, __typename: "Survey" } } },
});
const meta = { component: OtherResponses } satisfies Meta<
    typeof OtherResponses
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FriendsAndOthers: Story = {
    args: { survey_id: 1 },
    parameters: { mocks: [responseMock([r1, r2])] },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText("Friends"),
        ).toBeInTheDocument();
    },
};

export const NoFriends: Story = {
    args: { survey_id: 1 },
    parameters: { mocks: [responseMock([r2])] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Friends")).toBeInTheDocument();
        await expect(canvas.getByText("No friends")).toBeInTheDocument();
    },
};

export const NoOthers: Story = {
    args: { survey_id: 1 },
    parameters: { mocks: [responseMock([r1])] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Friends")).toBeInTheDocument();
        await expect(canvas.getByText("No others")).toBeInTheDocument();
    },
};
