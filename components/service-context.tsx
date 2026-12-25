"use client";

import { createContext, useContext, useState } from "react";
import type { ServiceId } from "@/lib/company";

const ServiceContext = createContext<{
  selected: ServiceId;
  select: (id: ServiceId) => void;
} | null>(null);

/** The direction picked on the road sign is also the one the request form opens with. */
export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [selected, select] = useState<ServiceId>("bitumen");
  return (
    <ServiceContext value={{ selected, select }}>{children}</ServiceContext>
  );
}

export function useSelectedService() {
  const value = useContext(ServiceContext);
  if (!value) throw new Error("useSelectedService needs a ServiceProvider");
  return value;
}
