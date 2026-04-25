import type { IconProps } from "./icon-props";

export const ViewIcon = (props: IconProps) => {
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
        d="M2.04175 7.58333L7.00008 10.7917L11.9584 7.58333"
        stroke="currentColor"
        strokeWidth="1.16667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.04175 4.95833L7.00008 8.16667L11.9584 4.95833L7.00008 1.75L2.04175 4.95833Z"
        stroke="currentColor"
        strokeWidth="1.16667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
