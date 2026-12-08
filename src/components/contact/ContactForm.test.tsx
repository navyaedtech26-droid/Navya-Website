import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ContactForm from "./ContactForm";
import { ToastProvider } from "@/components/common/Toast";

const submitContactMock = vi.fn();

vi.mock("@/services/contact", () => ({
  submitContact: (...args: unknown[]) => submitContactMock(...args),
}));

vi.mock("@/lib/turnstile", () => ({
  isTurnstileConfigured: () => false,
  getTurnstileSiteKey: () => "",
}));

function renderForm() {
  render(
    <ToastProvider>
      <ContactForm />
    </ToastProvider>
  );
}

describe("ContactForm", () => {
  beforeEach(() => {
    submitContactMock.mockReset();
    localStorage.clear();
  });

  it("validates required fields and email format", async () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));

    expect(await screen.findByText("Full Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Work email is required.")).toBeInTheDocument();
    expect(screen.getByText("Please select a service.")).toBeInTheDocument();
    expect(screen.getByText("Project Description is required.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText(/Work email/), { target: { value: "invalid-email" } });
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));

    expect(
      await screen.findByText("Invalid email format. Please enter a valid email (e.g. name@company.com).")
    ).toBeInTheDocument();
    expect(submitContactMock).not.toHaveBeenCalled();
  });

  it("allows toggling budget/timeline chips and submits a valid inquiry", async () => {
    submitContactMock.mockResolvedValue({ ok: true });
    const nowSpy = vi.spyOn(Date, "now");
    const base = Date.now();
    nowSpy.mockReturnValue(base);

    renderForm();

    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: "Ramesh Adhikari" } });
    fireEvent.change(screen.getByLabelText(/^Company$/i), { target: { value: "Himalayan Logistics" } });
    fireEvent.change(screen.getByLabelText(/Work email/), { target: { value: "ramesh@himalayan.com.np" } });
    fireEvent.change(screen.getByLabelText(/Service/), { target: { value: "Custom software development" } });

    const budgetChip = screen.getByRole("button", { name: "Rs. 3 Lakhs - 10 Lakhs" });
    fireEvent.click(budgetChip);
    expect(budgetChip).toHaveAttribute("aria-pressed", "true");

    const timelineChip = screen.getByRole("button", { name: "Within 1-3 months" });
    fireEvent.click(timelineChip);
    expect(timelineChip).toHaveAttribute("aria-pressed", "true");

    fireEvent.change(screen.getByLabelText(/Project description/), {
      target: { value: "We need an operations portal to replace spreadsheets across three warehouses." },
    });

    nowSpy.mockReturnValue(base + 3500);
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));

    await waitFor(() => expect(submitContactMock).toHaveBeenCalledTimes(1));
    expect(submitContactMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Ramesh Adhikari",
        email: "ramesh@himalayan.com.np",
        company: "Himalayan Logistics",
        service: "Custom software development",
        budget: "Rs. 3 Lakhs - 10 Lakhs",
        timeline: "Within 1-3 months",
        source: "contact_page",
        source_page: "/contact",
      }),
      undefined
    );
    expect(await screen.findByText("Message received")).toBeInTheDocument();
    nowSpy.mockRestore();
  });
});
