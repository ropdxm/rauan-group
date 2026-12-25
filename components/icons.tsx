import type { ServiceId } from "@/lib/content";

const paths: Record<ServiceId | "phone" | "whatsapp" | "check", string> = {
  bitumen: "M12 3s6.500 6.900 6.500 11.300a6.500 6.500 0 0 1-13 0C5.500 9.900 12 3 12 3ZM9 14.500a3 3 0 0 0 3 3",
  polyethylene: "M12 3.500 16 5.800v4.600l-4 2.300-4-2.300V5.800ZM7.500 12.200l4 2.300v4.200l-4 2.300-4-2.300v-4.200ZM16.500 12.200l4 2.300v4.200l-4 2.300-4-2.300v-4.200Z",
  agro: "M12 21V8M12 8c-2-1.500-2-4 0-5.500 2 1.500 2 4 0 5.500ZM12 13c-3 0-5-1.700-5-4.700 3 0 5 1.700 5 4.700ZM12 13c3 0 5-1.700 5-4.700-3 0-5 1.700-5 4.700ZM12 18.500c-3 0-5-1.700-5-4.700 3 0 5 1.700 5 4.700ZM12 18.500c3 0 5-1.700 5-4.700-3 0-5 1.700-5 4.700Z",
  logistics: "M2.500 6h11.500v10.500H2.500ZM14 9.500h4l3.500 3.700v3.300H14M8.500 17.500a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM19.500 17.500a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  customs: "M6 3h8.500L19 7.500V21H6ZM14 3v5h5M9 12h4M9 15.500h2.500M12.800 16.800l1.600 1.600 3-3.200",
  warehouse: "M3 20.500V9l9-5.500L21 9v11.500M7 20.500V12h10v8.500M7 16.200h10M12 16.200v4.300",
  phone: "M5 3.500h3.600l1.800 4.600-2.300 1.700a12.500 12.500 0 0 0 6.100 6.100l1.700-2.300 4.600 1.800V19a1.500 1.500 0 0 1-1.600 1.500C10.600 20 4 13.400 3.500 5.100A1.500 1.500 0 0 1 5 3.500Z",
  whatsapp: "M3.500 20.500l1.200-4.300a8.500 8.500 0 1 1 3.200 3.100ZM9 8.300c-.9.700-.8 2.300.8 4.300s3.500 3 4.700 2.500c.8-.3 1-1 1-1.600l-2-1-1 1c-1-.4-1.900-1.300-2.400-2.400l.9-1-.9-2Z",
  check: "m4.500 12.500 5 5 10-11",
};

export function Icon({ name, className = "size-6" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
