import { LOGOS, type LogoName } from "@/lib/logos";

export default function Logo({
  name = "laiva",
  className,
  label,
}: {
  name?: LogoName;
  className?: string;
  label?: string;
}) {
  const { href, viewBox } = LOGOS[name];
  return (
    <span
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ display: "block", lineHeight: 0 }}
    >
      <svg viewBox={viewBox} focusable="false" aria-hidden="true" style={{ display: "block", width: "100%", height: "auto", overflow: "hidden" }}>
        <use href={href} />
      </svg>
    </span>
  );
}
