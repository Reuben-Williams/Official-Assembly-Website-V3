import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/components/ContactForm";

const submitFormMock = vi.fn();

vi.mock("@/lib/forms", () => ({
  submitForm: (...args: unknown[]) => submitFormMock(...args),
}));

describe("ContactForm", () => {
  beforeEach(() => {
    submitFormMock.mockReset();
  });

  it("shows the confirmation after asynchronous submission", async () => {
    submitFormMock.mockResolvedValue({
      ok: true,
      message: "Your information has been received.",
    });

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Resident Name" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "resident@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Testing the contact form." } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => {
      expect(screen.getByText(/Your information has been received/i)).toBeInTheDocument();
    });
  });
});
