import Link from 'next/link';
import { Logo } from './Logo';

const link = 'hidden min-h-11 items-center px-3 hover:underline underline-offset-4 sm:flex';

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-plum-light text-paper">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav aria-label="Main" className="flex items-center gap-2 text-sm font-medium">
          <Link href="/#how" className={link}>
            How it works
          </Link>
          <Link href="/#safety" className={link}>
            Safety
          </Link>
          <Link
            href="/#waitlist"
            className="flex min-h-11 items-center rounded-full bg-coral px-5 font-semibold text-ink transition-colors hover:bg-gold"
          >
            Join the waitlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
