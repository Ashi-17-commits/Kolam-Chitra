import { cn } from '@/lib/utils';
import type { SVGProps } from 'react';

export function SiteLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-primary", props.className)}
    >
      <title>KolamChitra Logo</title>
      <path d="M12 2v20" />
      <path d="M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0" />
      <path d="M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14" />
      <path d="M5 5a7 7 0 0 1 7 7 7 7 0 0 1 7-7" />
      <path d="M19 19a7 7 0 0 1-7-7 7 7 0 0 1-7 7" />
    </svg>
  );
}
