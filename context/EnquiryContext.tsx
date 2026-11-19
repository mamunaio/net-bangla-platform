"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

export const DEFAULT_SERVICE = "Business operations";

interface EnquiryContextType {
  isOpen: boolean;
  initialService: string;
  openCount: number;
  openEnquiry: (service?: string, triggerEl?: HTMLElement | null) => void;
  closeEnquiry: () => void;
  invokingElement: HTMLElement | null;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialService, setInitialService] = useState(DEFAULT_SERVICE);
  const [openCount, setOpenCount] = useState(0);
  const [invokingElement, setInvokingElement] = useState<HTMLElement | null>(null);

  const openEnquiry = useCallback(
    (service?: string, triggerEl?: HTMLElement | null) => {
      // Deliberate default if service is omitted (generic CTA)
      const selected = service && service.trim().length > 0 ? service : DEFAULT_SERVICE;
      setInitialService(selected);

      // Track the element that opened the dialog for focus restoration
      if (triggerEl) {
        setInvokingElement(triggerEl);
      } else if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
        setInvokingElement(document.activeElement);
      } else {
        setInvokingElement(null);
      }

      setOpenCount((count) => count + 1);
      setIsOpen(true);
    },
    []
  );

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        isOpen,
        initialService,
        openCount,
        openEnquiry,
        closeEnquiry,
        invokingElement,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
}
