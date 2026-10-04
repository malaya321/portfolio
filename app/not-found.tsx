import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center px-6 text-center">
      <div className="backdrop" aria-hidden="true">
        <div className="aurora" />
        <div className="aurora" />
      </div>
      <div>
        <p className="hud !text-accent2">Signal lost · 404</p>
        <h1 className="holo-text mt-4 font-display text-6xl font-bold uppercase sm:text-8xl">404</h1>
        <p className="mt-6 max-w-md text-muted">That page isn&apos;t on the map. Head back to base and try again.</p>
        <Link href="/" className="btn group mt-8">
          Back home
          <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </main>
  );
}
