import type { IconProps } from "./icon-props";

export const CalendarIcon = (props: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <rect
        x="3"
        y="4"
        width="14"
        height="12"
        rx="3"
        ry="3"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="m17,7h0c0-1.6569-1.3431-3-3-3H6c-1.6569,0-3,1.3431-3,3h14Z"
        strokeWidth="0"
        fill="currentColor"
      />
      <line
        x1="6"
        y1="4"
        x2="6"
        y2="2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <line
        x1="14"
        y1="4"
        x2="14"
        y2="2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle cx="6.25" cy="9.25" r="1.25" fill="currentColor" />
      <circle cx="13.75" cy="9.25" r="1.25" fill="currentColor" />
      <circle cx="10" cy="9.25" r="1.25" fill="currentColor" />
      <circle cx="6.25" cy="12.75" r="1.25" fill="currentColor" />
      <circle cx="10" cy="12.75" r="1.25" fill="currentColor" />
    </svg>
  );
};
