export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 lg:px-12 py-12">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
        <div className="overflow-hidden">
          <p className="font-display text-[clamp(4rem,10vw,10rem)] leading-[0.85] tracking-tightest text-fg/10 select-none">
            AURVANA
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-6">
          <nav className="flex flex-col md:flex-row gap-4 md:gap-8 text-small text-muted">
            {['Work', 'Services', 'Studio', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-fg transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>
          <p className="text-small text-muted/50">
            © {year} Aurvana Creative Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
