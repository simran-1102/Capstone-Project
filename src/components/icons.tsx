import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M12 2c-2.941 0-5.643 1.255-7.5 3.32" />
      <path d="M12 22c2.941 0 5.643-1.255 7.5-3.32" />
      <path d="M2.68 15.5c.87-1.125 1.942-2.112 3.12-2.89" />
      <path d="M21.32 8.5c-.87 1.125-1.942 2.112-3.12 2.89" />
    </svg>
  ),
};
