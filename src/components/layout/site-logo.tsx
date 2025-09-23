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
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-primary", props.className)}
    >
      <title>Kolam Canvas Logo</title>
      <path d="M12 2L12 22" />
      <path d="M12 12C16.4183 12 20 8.41828 20 4" />
      <path d="M12 12C7.58172 12 4 15.5817 4 20" />
      <path d="M12 12C7.58172 12 4 8.41828 4 4" />
      <path d="M12 12C16.4183 12 20 15.5817 20 20" />
    </svg>
  );
}
