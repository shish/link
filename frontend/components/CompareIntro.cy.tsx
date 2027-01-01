import { CompareIntro } from "./CompareIntro";

describe("test", () => {
    const r = {
        id: 1,
        survey: {
            id: 1,
            name: "TestName",
            longDescription: "TestLongDesc",
        },
        owner: null,
        comparison: [
            {
                id: 1,
                section: "TestSection",
                order: 1,
                text: "TestText",
                flip: null,
                mine: "WILL" as const,
                theirs: "WILL" as const,
            },
        ],
    };

    it("playground", () => {
        cy.mount(<CompareIntro response={r} />);
        cy.contains("Comparing your answers for").should("exist");
    });
});
