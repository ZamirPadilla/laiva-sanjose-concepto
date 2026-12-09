// Hand-drawn style line icons (slightly irregular strokes to echo the brandbook illustrations)
type Name =
  | "arrow" | "arrowUpRight" | "plus" | "close" | "pool" | "plate" | "cup" | "glass" | "patio" | "bag"
  | "whatsapp" | "phone" | "mail" | "pin" | "instagram" | "calendar" | "user" | "chevron" | "play" | "pause" | "sun" | "star";

const paths: Record<Name, React.ReactNode> = {
  arrow: <path d="M3 12.2c5.8-.3 11.6-.1 17.4 0M14.6 6.2c1.9 2.1 3.8 4.1 5.9 6-2.2 1.8-4.1 3.8-5.9 5.8" />,
  arrowUpRight: <path d="M6.5 17.6C10.3 13.7 14 9.9 17.6 6.4M8.4 6.3c3.1.1 6.2 0 9.3.1.1 3.1 0 6.2.1 9.3" />,
  plus: <path d="M12 4.5c.1 5 0 10 .1 15M4.5 12.1c5-.1 10 0 15-.1" />,
  close: <path d="M5.6 5.4c4.3 4.4 8.6 8.8 12.9 13.1M18.4 5.6c-4.4 4.3-8.7 8.6-12.9 12.9" />,
  pool: (
    <>
      <path d="M3 17.4c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0M3 20.6c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" />
      <path d="M8.2 15.2V5.6c0-1.4 1-2.3 2.3-2.3M15.6 15.2V5.6c0-1.4 1-2.3 2.3-2.3M8.3 8.3h7.2M8.3 12h7.2" />
    </>
  ),
  plate: (
    <>
      <circle cx="12" cy="12.4" r="6.4" />
      <path d="M12 9.1c1.9.1 3.3 1.5 3.3 3.3M2.8 4v5.2c0 1 .8 1.8 1.8 1.8v9.2M4.6 4v4.6M21 4.2c-1.6.8-2.4 3-2.4 6.3h2.4v9.7" />
    </>
  ),
  cup: (
    <>
      <path d="M4.4 9.4h12.3c-.2 4.3-1.3 9.7-6.1 9.8-4.9.1-6.1-5.4-6.2-9.8ZM16.6 11c1.9-.4 3.4.4 3.3 2-.1 1.7-1.7 2.5-3.9 2.3M3.2 21.3c4.8-.2 9.5-.2 14.3 0" />
      <path d="M8.2 3.4c-.8 1 .9 1.9 0 3M12 2.8c-.8 1.1.9 2.1 0 3.3" />
    </>
  ),
  glass: (
    <path d="M5 3.6c4.7.1 9.3-.1 14 .1-1.8 3.2-4.4 6-7 8.6C9.4 9.7 7 6.8 5 3.6ZM12 12.3c-.1 2.9.1 5.8 0 8.6M7.6 21c2.9-.1 5.9 0 8.8-.1M8.7 7.3h6.7M17.4 2.6l2.4-1.4" />
  ),
  patio: (
    <>
      <path d="M3.2 21c5.9-.2 11.8-.1 17.6 0M5.6 21V8.6c0-3.6 2.9-6.1 6.4-6.1s6.4 2.6 6.4 6.1V21" />
      <circle cx="12" cy="9" r="2.6" />
      <path d="M12 21.1c-.1-2.4.1-4.8 0-7.2M9.4 16.4c1 .1 1.9.8 2.6 1.6.7-.9 1.6-1.6 2.7-1.7" />
    </>
  ),
  bag: <path d="M4.6 8.2c4.9.1 9.9-.1 14.8.1l-1 12.6c-4.3.1-8.6-.1-12.8 0L4.6 8.2ZM8.6 10.4V6.6c0-2.1 1.5-3.6 3.4-3.6s3.4 1.5 3.4 3.6v3.8" />,
  whatsapp: (
    <path d="M3.5 20.6l1.3-4.3a8.6 8.6 0 1 1 3.3 3.2l-4.6 1.1ZM9 8.1c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .5-.1.6l-.6.7c.6 1.3 1.6 2.3 2.9 2.9l.7-.6c.2-.2.4-.2.6-.1l1.9.8c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.9.5-2.1.6-3.5-.1a10 10 0 0 1-4.2-4.2c-.7-1.4-.6-2.6-.2-3.6Z" />
  ),
  phone: <path d="M5.2 3.6l3 .1 1.6 4-2 1.5c1.1 2.4 3 4.3 5.3 5.4l1.5-2 4 1.6v3c0 1.1-.9 2-2 2C9.9 18.8 5 13.9 3.2 5.6c0-1.1.9-2 2-2Z" />,
  mail: <path d="M3.4 5.8c5.7-.1 11.5.1 17.2 0v12.5c-5.7.1-11.5-.1-17.2 0V5.8ZM3.6 6.2c2.8 2.3 5.6 4.5 8.4 6.6 2.9-2.1 5.7-4.3 8.4-6.6" />,
  pin: (
    <>
      <path d="M12 21.2c-3.9-4.3-6.6-8-6.6-11.4A6.6 6.6 0 0 1 12 3.2c3.7 0 6.6 2.9 6.6 6.6 0 3.4-2.7 7.1-6.6 11.4Z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.3 6.6h.1" />
    </>
  ),
  calendar: <path d="M3.8 6c5.5-.1 11-.1 16.4 0v14.1c-5.5.1-11 0-16.4 0V6ZM3.9 10.2c5.4-.1 10.8.1 16.2 0M8 3.4v4.2M16 3.4v4.2" />,
  user: (
    <>
      <circle cx="12" cy="8.2" r="3.9" />
      <path d="M4.4 20.6c.6-3.9 3.7-6.2 7.6-6.2s7 2.3 7.6 6.2" />
    </>
  ),
  chevron: <path d="M6.2 9.4c2 1.9 3.9 3.8 5.8 5.8 2-2 3.9-3.9 5.8-5.8" />,
  play: <path d="M7.4 4.8c4.2 2.3 8.3 4.7 12.4 7.2-4.1 2.4-8.2 4.9-12.4 7.2-.1-4.8 0-9.6 0-14.4Z" />,
  pause: <path d="M8.6 5.2c.1 4.5 0 9.1.1 13.6M15.4 5.2c-.1 4.5 0 9.1-.1 13.6" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M5.3 18.7l1.9-1.9M16.8 7.2l1.9-1.9" />
    </>
  ),
  star: <path d="M12 3.2l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7L12 3.2Z" />,
};

export default function Icon({
  name,
  size = 24,
  stroke = 1.4,
  className,
}: {
  name: Name;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
export type { Name as IconName };
