import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PopupModal } from "react-calendly";

// Replace with your real Calendly link any time.
export const CALENDLY_URL = "https://calendly.com/rashidatyusuf/intro";

type Ctx = { open: () => void };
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
    <BookingCtx.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      {rootEl && (
        <PopupModal
          url={CALENDLY_URL}
          open={isOpen}
          onModalClose={() => setIsOpen(false)}
          rootElement={rootEl}
        />
      )}
    </BookingCtx.Provider>
  );
}

type BtnProps = {
  children: ReactNode;
  className?: string;
};

export function BookingButton({ children, className }: BtnProps) {
  const { open } = useBooking();
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
