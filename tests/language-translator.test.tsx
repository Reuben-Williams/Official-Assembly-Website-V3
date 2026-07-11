import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it } from "vitest";

import { LanguageProvider, LanguageToggle, SiteTranslator } from "@/components/LanguageTranslator";

describe("LanguageTranslator", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = "en";
  });

  it("switches visible site copy to Spanish and restores English", async () => {
    render(
      <LanguageProvider>
        <LanguageToggle />
        <SiteTranslator />
        <main>
          <h1>Constituent service with a clear path forward.</h1>
          <p>Get help with an issue</p>
        </main>
      </LanguageProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /Español/i }));

    await waitFor(() => {
      expect(screen.getByText("Servicio a los constituyentes con un camino claro hacia adelante.")).toBeInTheDocument();
    });
    expect(screen.getByText("Recibir ayuda con un asunto")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("es");

    fireEvent.click(screen.getByRole("button", { name: /English/i }));

    await waitFor(() => {
      expect(screen.getByText("Constituent service with a clear path forward.")).toBeInTheDocument();
    });
    expect(document.documentElement.lang).toBe("en");
  });
});
