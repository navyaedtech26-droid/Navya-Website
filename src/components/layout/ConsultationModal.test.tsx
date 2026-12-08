import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ConsultationModal from "./ConsultationModal";
import { ToastProvider } from "@/components/common/Toast";

const submitContactMock = vi.fn();

vi.mock("@/services/contact", () => ({
  submitContact: (...args: unknown[]) => submitContactMock(...args),
}));

vi.mock("@/lib/turnstile", () => ({
  isTurnstileConfigured: () => false,
  getTurnstileSiteKey: () => "",
}));

function renderModal(route = "/") {
  const onOpenChange = vi.fn();
  render(
    <MemoryRouter initialEntries={[route]}>
      <ToastProvider>
        <ConsultationModal open onOpenChange={onOpenChange} />
      </ToastProvider>
    </MemoryRouter>
  );
  return { onOpenChange };
}

describe("ConsultationModal", () => {
  beforeEach(() => {
    submitContactMock.mockReset();
    localStorage.clear();
  });

  it("pre-selects the matching service based on current route context", () => {
    renderModal("/services/websites");
    expect(screen.getByText("Context: Website development")).toBeInTheDocument();
    const select = screen.getByLabelText(/What do you need help with/) as HTMLSelectElement;
    expect(select.value).toBe("Website development");
  });

  it("shows required-field validation errors when submitted empty", async () => {
    renderModal("/");
    fireEvent.click(screen.getByRole("button", { name: /Request consultation/i }));

    expect(await screen.findByText("Full name is required.")).toBeInTheDocument();
    expect(screen.getByText("Work email is required.")).toBeInTheDocument();
    expect(screen.getByText("Phone or WhatsApp number is required to schedule your call.")).toBeInTheDocument();
    expect(screen.getByText("Please select what you need help with.")).toBeInTheDocument();
    expect(screen.getByText("Please select your preferred consultation timing.")).toBeInTheDocument();
    expect(screen.getByText("Please share a brief summary of your project or goals.")).toBeInTheDocument();
    expect(submitContactMock).not.toHaveBeenCalled();
  });

  it("submits valid consultation details and displays confirmation", async () => {
    submitContactMock.mockResolvedValue({ ok: true });
    const nowSpy = vi.spyOn(Date, "now");
    const baseTime = Date.now();
    nowSpy.mockReturnValue(baseTime);

    renderModal("/industries/schools");

    expect(screen.getByText("Context: Industry: Schools")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: "Sita Gurung" } });
    fireEvent.change(screen.getByLabelText(/Work email/), { target: { value: "sita@school.edu.np" } });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp/), { target: { value: "+977 9841000000" } });
    fireEvent.change(screen.getByLabelText(/What do you need help with/), {
      target: { value: "Website development" },
    });
    fireEvent.change(screen.getByLabelText(/Preferred consultation timing/), {
      target: { value: "This week" },
    });
    fireEvent.change(screen.getByLabelText(/Project or challenge summary/), {
      target: { value: "We need an admissions portal and school website redesign." },
    });

    // Advance past useSpamGuard's 3s minimum human fill window
    nowSpy.mockReturnValue(baseTime + 3500);
    fireEvent.click(screen.getByRole("button", { name: /Request consultation/i }));

    await waitFor(() => expect(submitContactMock).toHaveBeenCalledTimes(1));
    expect(submitContactMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Sita Gurung",
        email: "sita@school.edu.np",
        phone: "+977 9841000000",
        service: "Website development",
      }),
      undefined
    );
    expect(await screen.findByText("Consultation requested")).toBeInTheDocument();
    nowSpy.mockRestore();
  });
});
