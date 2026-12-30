import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SITE_URL } from './site';
import { profile } from './content';

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap', variable: '--font-archivo' });

const title = `${profile.name} · Software Engineer: Vision, Automation & Full-Stack`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.description,
  alternates: { canonical: '/' },
  authors: [{ name: profile.name, url: SITE_URL }],
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.name,
    title,
    description: profile.description,
    locale: 'en_US'
  },
  twitter: { card: 'summary_large_image', title, description: profile.description },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0a09' }
  ]
};

const nav = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills', wideOnly: true },
  { href: '#contact', label: 'Contact' }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>

        <header className="sticky top-0 z-40 border-b border-line bg-bg">
          <div className="mx-auto flex h-14 max-w-[69rem] items-center justify-between px-5">
            <a href="#top" className="font-semibold">
              {profile.shortName}
            </a>
            <nav aria-label="Sections" className="text-sm">
              <ul className="flex items-center gap-4 sm:gap-6">
                {nav.map((item) => (
                  <li key={item.href} className={item.wideOnly ? 'hidden sm:block' : undefined}>
                    <a href={item.href} className="text-muted transition-colors hover:text-fg">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="mx-auto max-w-[69rem] px-5 outline-none">
          {children}
        </main>

        <footer className="mx-auto max-w-[69rem] border-t border-line px-5 py-10 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js and Tailwind CSS.{' '}
            <a href="https://github.com/menesdeniz1/portfolio" className="link">
              Source
            </a>
          </p>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
