import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-20 flex items-center bg-background">
      <Link className="flex items-center justify-center gap-2" href="#">
        <Image src="/images/Logo.png" alt="Statill Logo" width={40} height={40} />
        <span className="text-3xl font-headline font-bold text-primary">Statill</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
        <Link className="text-lg font-headline hover:underline underline-offset-4" href="#">
          Inicio
        </Link>
        <Link className="text-lg font-headline hover:underline underline-offset-4" href="#features">
          Funciones
        </Link>
        <Link className="text-lg font-headline hover:underline underline-offset-4" href="#faq">
          FAQ
        </Link>
        <Button size="lg" className="rounded-lg border-2 border-black shadow-[4px_4px_0px_#000] hover:shadow-none transition-shadow">Sign Up</Button>
        <Button size="lg" variant="outline" className="rounded-lg">Log in</Button>
      </nav>
    </header>
  );
}
