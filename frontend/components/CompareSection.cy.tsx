import { CompareSection } from "./CompareSection";

describe("test", () => {
    it("playground", () => {
        cy.mount(
            <section>
                <CompareSection
                    section={"Test Section"}
                    comparisons={[
                        {
                            section: "Food",
                            order: 42,
                            text: "Cake",
                            flip: null,
                            mine: "WANT",
                            theirs: "WILL",
                        },
                        {
                            section: "Food",
                            order: 43,
                            text: "Pie",
                            flip: null,
                            mine: "WILL",
                            theirs: "WANT",
                        },
                        {
                            section: "Food",
                            order: 44,
                            text: "Pastry",
                            flip: null,
                            mine: "WANT",
                            theirs: "WANT",
                        },
                        {
                            section: "Food",
                            order: 45,
                            text: "Cooking Eggs",
                            flip: "Eating Eggs",
                            mine: "WANT",
                            theirs: "WILL",
                        },
                        {
                            section: "Food",
                            order: 46,
                            text: "Cooking Bacon",
                            flip: "Eating Bacon",
                            mine: "WILL",
                            theirs: "WANT",
                        },
                        {
                            section: "Food",
                            order: 47,
                            text: "Cooking Cheese",
                            flip: "Eating Cheese",
                            mine: "WANT",
                            theirs: "WANT",
                        },
                    ]}
                />
            </section>,
        );
        cy.contains("want").should("exist");
    });
});
