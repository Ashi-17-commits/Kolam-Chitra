import Link from "next/link";
import { SiteLogo } from "./site-logo";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { AuthButton } from "../auth-button";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b">
      <Link href="/" className="flex items-center justify-center mr-6" prefetch={false}>
        <SiteLogo className="h-8 w-8" />
        <span className="ml-3 text-lg font-semibold font-headline">Kolam AI</span>
      </Link>
      <MainNav className="hidden md:flex" />
      <div className="ml-auto flex items-center gap-4">
        <AuthButton />
        <MobileNav className="md:hidden" />
      </div>
    </header>
  );
}
