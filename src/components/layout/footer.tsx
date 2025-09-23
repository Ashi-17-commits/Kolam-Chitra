import Link from "next/link";
import { SiteLogo } from "./site-logo";

export function Footer() {
  return (
    <footer className="border-t bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <SiteLogo className="h-6 w-6 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">&copy; 2024 KolamChitra. All rights reserved.</span>
          </div>
          <nav className="flex gap-4 sm:gap-6">
            <Link href="#" className="text-sm hover:text-primary underline-offset-4" prefetch={false}>
              About
            </Link>
            <Link href="#" className="text-sm hover:text-primary underline-offset-4" prefetch={false}>
              Contact
            </Link>
            <Link href="#" className="text-sm hover:text-primary underline-offset-4" prefetch={false}>
              Heritage Resources
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
