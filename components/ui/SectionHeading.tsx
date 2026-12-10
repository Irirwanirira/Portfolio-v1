import type { ReactNode } from "react";
import { Pill } from "./Pill";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: Props) {
  const alignClasses =
    align === "center"
      ? "items-center text-center mx-auto"
      : "items-start text-left";

  return (
    <div
      className={cn(
        "flex flex-col gap-5 max-w-3xl",
        alignClasses,
        className,
      )}
    >
      <Pill variant="outline">{eyebrow}</Pill>
      <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-pretty text-base text-muted md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
