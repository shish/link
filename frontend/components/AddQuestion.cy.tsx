import { AddQuestion } from "./AddQuestion";

describe("test", () => {
    it("playground", () => {
        cy.mount(
            <AddQuestion
                survey={{
                    id: 42,
                    name: "Test Name",
                    description: "Test Description",
                    longDescription: "Test Long Description",
                    owner: { username: "Shish" },
                    questions: [],
                }}
            />,
        );
        cy.contains("Add Question").should("exist");
    });
});
