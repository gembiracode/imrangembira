import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "outline";
  icon?: ReactNode;
  onClick?: () => void;
  href?: string;
};

export default function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  href,
}: ButtonProps) {
  const base =
    "flex items-center gap-2 rounded-btn px-5 py-3 text-sm font-medium transition-transform hover:scale-[1.02]";

  const styles =
    variant === "primary"
      ? "bg-primary text-white"
      : "border border-border bg-white text-black hover:bg-neutral-50";

  const className = `${base} ${styles}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
      {icon}
    </button>
  );
}
