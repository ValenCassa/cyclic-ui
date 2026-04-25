import type { IconProps } from "./icon-props";

export const BellIcon = (props: IconProps) => {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12.25 9.91664C11.3906 9.91664 10.6944 9.22053 10.6944 8.36108V5.05553C10.6944 3.01542 9.04011 1.36108 7 1.36108C4.95989 1.36108 3.30556 3.01542 3.30556 5.05553V8.36108C3.30556 9.22053 2.60944 9.91664 1.75 9.91664H12.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.16671 11.9656C7.93376 12.3681 7.49852 12.6389 7.00004 12.6389C6.50156 12.6389 6.06632 12.3681 5.83337 11.9656"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
