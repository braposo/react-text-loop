import React from "react";
import { render, cleanup } from "@testing-library/react";
import TextLoop from "../components/TextLoop";

afterEach(() => {
    cleanup();
});

describe("TextLoop Internationalization", () => {
    it("(a) default language behavior remains unchanged", () => {
        const { getByText } = render(<TextLoop children={["First", "Second"]} />);
        // Should render the first item unchanged
        getByText("First");
    });

    it("(b) switches language and updates rendered text", () => {
        const translations = {
            zh: { greeting: "你好", farewell: "再见" },
            es: { greeting: "Hola", farewell: "Adiós" },
        };

        const { rerender, getByText } = render(
            <TextLoop lang="zh" translations={translations} children={["greeting", "farewell"]} />
        );

        // Should display the Chinese translation for the first key
        getByText("你好");

        // Switch to Spanish and ensure text updates
        rerender(
            <TextLoop lang="es" translations={translations} children={["greeting", "farewell"]} />
        );
        getByText("Hola");
    });

    it("(c) falls back to original value when translation key is missing", () => {
        const translations = { zh: { known: "已知" } };
        const { getByText } = render(
            <TextLoop lang="zh" translations={translations} children={["unknown", "known"]} />
        );

        // First item has no translation; should fall back to the original value
        getByText("unknown");
    });
});
