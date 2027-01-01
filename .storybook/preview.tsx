import type { MockedResponse } from "@apollo/client/testing";
import type { Decorator, Preview } from "@storybook/react-vite";
import { DevApp } from "../frontend/App";
import { GET_ME } from "../frontend/providers/LoginProvider";

const loggedInUser: MockedResponse = {
    request: {
        query: GET_ME,
        variables: {},
    },
    result: {
        data: {
            me: {
                __typename: "User",
                username: "Mochael",
                email: "mock@example.com",
            },
        },
    },
};

const withAppContext: Decorator = (Story, context) => (
    <DevApp
        component={<Story />}
        mocks={[
            loggedInUser,
            ...((context.parameters.mocks ?? []) as MockedResponse[]),
        ]}
    />
);

const preview: Preview = {
    decorators: [withAppContext],
};

export default preview;
