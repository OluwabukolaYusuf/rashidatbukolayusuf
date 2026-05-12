import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PopupModal } from "react-calendly";
import { trackEvent } from "@/lib/analytics";

// Replace with your real Calendly link any time.
export const CALENDLY_URL = "https://calendly.com/bukola123";

type Ctx = { open: (location?: string) => void };
const BookingCtx = createContext<Ctx>({ open: () => {} });

export function useBooking() {
  return useContext(BookingCtx);
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [rootEl, setRootEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRootEl(document.body);
  }, []);

  return (
    <BookingCtx.Provider
      value={{
        open: (location?: string) => {
          trackEvent("booking_open", { location: location ?? "unknown" });
          setIsOpen(true);
        },
      }}
    >
      {children}
      {rootEl && (
        <PopupModal
          url={CALENDLY_URL}
          open={isOpen}
          onModalClose={() => {
            trackEvent("booking_close");
            setIsOpen(false);
          }}
          rootElement={rootEl}
        />
      )}
    </BookingCtx.Provider>
  );
}

type BtnProps = {
  children: ReactNode;
  className?: string;
  /** Where this CTA lives (e.g. "hero", "nav", "mid_cta"). Used in analytics. */
  location: string;
  label?: string;
};

export function BookingButton({ children, className, location, label }: BtnProps) {
  const { open } = useBooking();
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent("cta_click", { cta: "book_session", location, label });
        open(location);
      }}
      className={className}
      data-analytics-cta="book_session"
      data-analytics-location={location}
    >
      {children}
    </button>
  );
}
