// Small inline SVG icon set – no icon library needed.
const Svg = ({ children, size = 20, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const HomeIcon = (p) => (
  <Svg {...p}><path d="M12 3 2.5 10.5V21h7v-6h5v6h7V10.5L12 3Zm0 2.6 7.5 5.9V19h-3v-6h-9v6h-3v-7.5L12 5.6Z" /></Svg>
);
export const SearchIcon = (p) => (
  <Svg {...p}><path d="M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.74 4.73-1.42 1.42-4.73-4.74A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z" /></Svg>
);
export const LibraryIcon = (p) => (
  <Svg {...p}><path d="M4 3h2v18H4V3Zm5 0h2v18H9V3Zm4.5 1.3 1.9-.6 5.2 16.5-1.9.6-5.2-16.5Z" /></Svg>
);
export const PlusIcon = (p) => (
  <Svg {...p}><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4Z" /></Svg>
);
export const PlayIcon = (p) => (
  <Svg {...p}><path d="M7 4.5v15a.8.8 0 0 0 1.2.7l12.2-7.5a.8.8 0 0 0 0-1.4L8.2 3.8A.8.8 0 0 0 7 4.5Z" /></Svg>
);
export const PauseIcon = (p) => (
  <Svg {...p}><path d="M6 4h4v16H6V4Zm8 0h4v16h-4V4Z" /></Svg>
);
export const NextIcon = (p) => (
  <Svg {...p}><path d="M17 5h2v14h-2V5ZM5 5.8v12.4a.7.7 0 0 0 1.1.6l9-6.2a.7.7 0 0 0 0-1.2l-9-6.2a.7.7 0 0 0-1.1.6Z" /></Svg>
);
export const PrevIcon = (p) => (
  <Svg {...p}><path d="M5 5h2v14H5V5Zm14 .8v12.4a.7.7 0 0 1-1.1.6l-9-6.2a.7.7 0 0 1 0-1.2l9-6.2a.7.7 0 0 1 1.1.6Z" /></Svg>
);
export const ShuffleIcon = (p) => (
  <Svg {...p}><path d="M17 3.5 21 7l-4 3.5V8h-1.7c-1.1 0-2 .5-2.6 1.4l-5 7.5A5 5 0 0 1 3.6 19H2v-2h1.6c1 0 1.7-.4 2.3-1.2l5-7.5A5 5 0 0 1 15.3 6H17V3.5ZM2 5h1.6a5 5 0 0 1 4.2 2.3l.7 1-1.2 1.8-1.2-1.7A3 3 0 0 0 3.6 7H2V5Zm9.8 9.7 1.2-1.8 1.1 1.7c.6.9 1.5 1.4 2.6 1.4H17v-2.5l4 3.5-4 3.5V18h-1.7a5 5 0 0 1-4.2-2.3l-.3-1Z" /></Svg>
);
export const RepeatIcon = (p) => (
  <Svg {...p}><path d="M7 5h10a4 4 0 0 1 4 4v4h-2V9a2 2 0 0 0-2-2H7v2.5L3.5 6 7 2.5V5Zm10 14H7a4 4 0 0 1-4-4v-4h2v4a2 2 0 0 0 2 2h10v-2.5l3.5 3.5-3.5 3.5V19Z" /></Svg>
);
export const HeartIcon = ({ filled, ...p }) =>
  filled ? (
    <Svg {...p}><path d="M12 21s-7.5-4.6-9.5-9.1C1 8.4 3 4.5 6.8 4.5c2.2 0 3.6 1.2 5.2 3 1.6-1.8 3-3 5.2-3 3.8 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21Z" /></Svg>
  ) : (
    <Svg {...p}><path d="M6.8 4.5c2.2 0 3.6 1.2 5.2 3 1.6-1.8 3-3 5.2-3 3.8 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21s-7.5-4.6-9.5-9.1C1 8.4 3 4.5 6.8 4.5Zm0 2c-2.3 0-3.5 2.4-2.5 4.6 1.3 2.9 5.8 6.2 7.7 7.5 1.9-1.3 6.4-4.6 7.7-7.5 1-2.2-.2-4.6-2.5-4.6-1.4 0-2.4.8-3.7 2.3L12 10.5l-1.5-1.7C9.2 7.3 8.2 6.5 6.8 6.5Z" /></Svg>
  );
export const VolumeIcon = ({ level = 1, ...p }) => (
  <Svg {...p}>
    <path d="M3 9h4l5-4v14l-5-4H3V9Z" />
    {level > 0 && <path d="M15 9.2a4 4 0 0 1 0 5.6l-1.4-1.4a2 2 0 0 0 0-2.8L15 9.2Z" />}
    {level > 0.5 && <path d="M17.8 6.4a8 8 0 0 1 0 11.2l-1.4-1.4a6 6 0 0 0 0-8.4l1.4-1.4Z" />}
    {level === 0 && <path d="m15.3 9.3 1.4-1.4 2 2 2-2 1.4 1.4-2 2 2 2-1.4 1.4-2-2-2 2-1.4-1.4 2-2-2-2Z" />}
  </Svg>
);
export const DotsIcon = (p) => (
  <Svg {...p}><path d="M5 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" /></Svg>
);
export const ClockIcon = (p) => (
  <Svg {...p}><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm1 3v4.6l3.2 3.2-1.4 1.4-3.8-3.8V7h2Z" /></Svg>
);
export const TrashIcon = (p) => (
  <Svg {...p}><path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 12H7L6 9Zm2.2 2 .7 8h6.2l.7-8H8.2Z" /></Svg>
);
export const EditIcon = (p) => (
  <Svg {...p}><path d="m15.2 3.8 5 5L9 20H4v-5L15.2 3.8Zm0 2.8L6 15.8V18h2.2l9.2-9.2-2.2-2.2Z" /></Svg>
);
export const CloseIcon = (p) => (
  <Svg {...p}><path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6 10.6 12 5 6.4 6.4 5Z" /></Svg>
);
export const MusicIcon = (p) => (
  <Svg {...p}><path d="M9 4.5 20 2v13.5a3.5 3.5 0 1 1-2-3.2V6.5l-7 1.6v9.4A3.5 3.5 0 1 1 9 14.3V4.5Z" /></Svg>
);
export const LogoIcon = (p) => (
  <Svg {...p} viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="16" fill="#1ed760" />
    <path d="M9 12.5c4.6-1.4 10-1 14 1.2M10 16.6c3.8-1.1 8.2-.7 11.5 1.1M11 20.4c3-.8 6.2-.5 8.8.9" stroke="#000" strokeWidth="2.2" strokeLinecap="round" fill="none" />
  </Svg>
);
