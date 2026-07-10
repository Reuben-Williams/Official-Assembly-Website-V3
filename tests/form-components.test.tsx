import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/components/ContactForm";

const submitDemoFormMock = vi.fn();

vi.mock("@/lib/supabase/forms", () => ({
  submitDemoForm: (...args: unknown[]) => submitDemoFormMock(...args),
}));

describe("ContactForm", () => {
  beforeEach(() => {
    submitDemoFormMock.mockReset();
  });

  it("shows the demo confirmation after asynchronous submission", async () => {
    submitDemoFormMock.mockResolvedValue({
      ok: true,
      mode: "demo",
      message: "Demo saved locally. Add Supabase env vars to store submissions.",
    });

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Demo Resident" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "resident@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Testing the static demo form." } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => {
      expect(screen.getByText(/Demo saved locally/i)).toBeInTheDocument();
    });
  });
});
