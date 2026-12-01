import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ size = "lg", className }: { size?: "lg" | "sm"; className?: string }) {
  return (
    <Link
      to="/"
      className={cn("inline-flex flex-col items-center text-center", className)}
      aria-label="BASE — Portal Gastronômico, página inicial"
    >
      <span
        className={cn(
          "font-serif font-medium leading-none tracking-[0.18em]",
          size === "lg" ? "text-6xl sm:text-7xl md:text-8xl" : "text-3xl",
        )}
      >
        BASE
      </span>
      <span className={cn("eyebrow mt-2 text-muted-foreground", size === "sm" && "text-[0.55rem]")}>
        Portal Gastronômico
      </span>
    </Link>
  );
}
