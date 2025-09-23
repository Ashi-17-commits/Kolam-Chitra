import Link from "next/link"
import { SiteLogo } from "./site-logo"
import { Button } from "@/components/ui/button"
import { Wand2 } from "lucide-react"

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <SiteLogo className="h-8 w-8" />
        <span className="ml-4 text-lg font-semibold font-headline">Kolam Canvas</span>
      </Link>
      <nav className="ml-auto flex gap-2 sm:gap-4">
        <Link href="/#explore" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          <Button variant="ghost">Explore</Button>
        </Link>
        <Link href="/studio" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          <Button>
            <Wand2 className="mr-2 h-4 w-4" />
            AI Studio
          </Button>
        </Link>
      </nav>
    </header>
  )
}
