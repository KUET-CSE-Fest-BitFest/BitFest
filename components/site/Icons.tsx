/* One line-icon set: 24px grid, 1.75 stroke, currentColor. */
const PATHS = {
  calendar: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
  pin: "M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.800-7 11-7 11ZM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5L5 19",
  train: "M6 4h12a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1ZM5 11h14M9 14h.01M15 14h.01M8 17l-2 4M16 17l2 4",
  bus: "M5 5h14a1 1 0 0 1 1 1v11H4V6a1 1 0 0 1 1-1ZM4 12h16M7 17v2M17 17v2M8 14.500h.01M16 14.500h.01",
  plane: "M21 3 3 10.500l6.500 3L12.500 20 21 3ZM9.500 13.500 14 9",
  local: "M3 16V10l3-4h8l4 5h1a2 2 0 0 1 2 2v3h-2M9 16h6M3 16h2M7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3 11h15",
  map: "M9 4 3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500L9 4ZM9 4v13.500M15 6.500V20",
  directions: "M3 11 21 3l-8 18-2-8-8-2Z",
  out: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  mail: "M3 6h18v12H3zM3 7l9 6.500L21 7",
  phone: "M6 3h3.500l1.500 4.500-2.200 1.600a12 12 0 0 0 6.100 6.100l1.600-2.200L21 14.500V18a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.800 10.600c.6.500.8 1.400.8 2.400h6c0-1 .2-1.900.8-2.400A6 6 0 0 0 12 3Z",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14",
  talk: "M4 5h16v11H9l-5 4zM8 9.500h8M8 12.500h5",
  chart: "M4 20h16M7 16v-4M12 16V6M17 16V9",
  flag: "M6 21V4M6 4h11l-2.500 4L17 12H6",
  case: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  robot: "M6 8h12v10H6zM12 8V4M9.500 12.500h.01M14.500 12.500h.01M10 15.500h4M3 12v3M21 12v3",
  medal: "M12 21a5.500 5.500 0 1 0 0-11 5.500 5.500 0 0 0 0 11ZM8.500 11 5 3h4l3 6M15.500 11 19 3h-4l-3 6",
  game: "M8 8h8a5 5 0 0 1 5 5v2a3 3 0 0 1-5.300 1.900L14.500 15h-5l-1.200 1.900A3 3 0 0 1 3 15v-2a5 5 0 0 1 5-5ZM8 10.500v3M6.500 12h3M16 11h.01M17.500 13h.01",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  pause: "M8 5v14M16 5v14",
  play: "M8 5l11 7-11 7Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500a7.500 7.500 0 0 1 15 0",
  users: "M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20a6.500 6.500 0 0 1 13 0M16 4.900a3.500 3.500 0 0 1 0 6.200M18 14.200a6.500 6.500 0 0 1 3.500 5.800",
  cash: "M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6.500 12h.01M17.500 12h.01",
  ticket: "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4ZM14 7v2M14 11v2M14 15v2",
  list: "M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01",
};
export type IconName = keyof typeof PATHS;
export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}
