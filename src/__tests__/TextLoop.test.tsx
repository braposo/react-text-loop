import React from "react";
import { render, cleanup } from "@testing-library/react";
import TextLoop from "../components/TextLoop";

afterEach(() => {
    cleanup();
});

describe("TextLoop i18n support", () => {
    it("default behavior remains unchanged when no translations provided", () => {
        const { getByText } = render(
            <TextLoop interval={0}>
                {"Hello"}
                {"World"}
            </TextLoop>
        );
        expect(getByText("Hello")).toBeTruthy();
    });

    it("updates displayed text when switching language", () => {
        const translations = {
            en: { Hello: "Hello", World: "World" },
            zh: { Hello: "你好", World: "世界" },
        } as Record<string, Record<string, string>>;

        const { getByText, rerender } = render(
            <TextLoop interval={0} lang="en" translations={translations}>
                {"Hello"}
                {"World"}
            </TextLoop>
        );
        expect(getByText("Hello")).toBeTruthy();

        rerender(
            <TextLoop interval={0} lang="zh" translations={translations}>
                {"Hello"}
                {"World"}
            </TextLoop>
        );
        expect(getByText("你好")).toBeTruthy();
    });

    it("falls back to original value when translation key is missing", () => {
        const translations = {
            zh: { World: "世界" },
        } as Record<string, Record<string, string>>;

        const { getByText } = render(
            <TextLoop interval={0} lang="zh" translations={translations}>
                {"Hello"}
            </TextLoop>
        );
        // "Hello" doesn't exist in translations.zh, should fall back to original
        expect(getByText("Hello")).toBeTruthy();
    });
});
