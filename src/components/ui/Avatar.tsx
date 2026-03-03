import { cn } from "@/lib/utils";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  verified?: boolean;
}

const sizeMap = {
  xs: "w-6 h-6 text-xs",
  sm: "w-8 h-8 text-sm",
  md: "w-10 h-10 text-base",
  lg: "w-12 h-12 text-lg",
  xl: "w-16 h-16 text-xl",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getColor(name: string) {
  const colors = [
    "oklch(0.52 0.18 22)",
    "oklch(0.52 0.15 145)",
    "oklch(0.52 0.15 240)",
    "oklch(0.52 0.15 280)",
    "oklch(0.55 0.15 72)",
  ];
  const idx =
    name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) %
    colors.length;
  return colors[idx];
}

export function Avatar({ name, src, size = "md", className, verified }: AvatarProps) {
  return (
    <span
      className={cn("relative inline-flex flex-shrink-0", className)}
      aria-label={verified ? `${name} (verified)` : name}
      role="img"
    >
      <span
        className={cn(
          "rounded-[var(--radius-md)] flex items-center justify-center font-display font-semibold text-[var(--text-primary)] overflow-hidden",
          sizeMap[size]
        )}
        style={{ backgroundColor: src ? undefined : getColor(name) }}
        aria-hidden="true"
      >
        {src ? (
          <img src={src} alt="" className="w-full h-full object-cover" />
        ) : (
          getInitials(name)
        )}
      </span>
      {verified && (
        <span
          className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[var(--green)] rounded-full border-2 border-[var(--bg)] flex items-center justify-center"
          aria-hidden="true"
        >
          <svg viewBox="0 0 8 8" className="w-2 h-2" fill="none">
            <path
              d="M1 4L3 6L7 2"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </span>
  );
}
