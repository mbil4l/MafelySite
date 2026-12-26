import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-plum-deep text-mauve">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-10 text-sm sm:px-8">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          {/* Not Links: on Windows, next export names these pages' prefetch files wrongly and they 404. */}
          {[
            ['/privacy', 'Privacy'],
            ['/terms', 'Terms'],
            ['/guidelines', 'Community Guidelines'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="flex min-h-11 items-center hover:text-paper hover:underline">
              {label}
            </a>
          ))}
          <a href="mailto:hello@mafely.com" className="flex min-h-11 items-center hover:text-paper hover:underline">
            hello@mafely.com
          </a>
        </nav>
        <p>© {new Date().getFullYear()} Mafely</p>
      </div>
    </footer>
  );
}
