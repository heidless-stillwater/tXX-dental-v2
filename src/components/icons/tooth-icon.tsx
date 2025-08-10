import type { SVGProps } from 'react';

export function ToothIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 2a10.9 10.9 0 0 1 5.3 4.4 10.9 10.9 0 0 1-5.8 17.1 10.9 10.9 0 0 1-13-9.1A10.9 10.9 0 0 1 9.5 2z" />
      <path d="M16 8s-2 6-6 6" />
    </svg>
  );
}
