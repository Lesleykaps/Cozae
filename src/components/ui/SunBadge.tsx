import { cn } from "@/lib/cn";

export function SunBadge({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative inline-flex h-24 w-24 items-center justify-center",
        className,
      )}
      aria-hidden
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 spin-slow text-accent"
      >
        <g fill="currentColor">
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const cx = 50 + Math.cos(angle) * 42;
            const cy = 50 + Math.sin(angle) * 42;
            return (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx="8"
                ry="4"
                transform={`rotate(${(i / 16) * 360} ${cx} ${cy})`}
              />
            );
          })}
          <circle cx="50" cy="50" r="30" />
        </g>
      </svg>
      <span className="relative z-10 text-center font-display text-xs font-semibold leading-tight text-cream">
        {label}
      </span>
    </div>
  );
}
