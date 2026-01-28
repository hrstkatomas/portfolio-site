'use client'

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);

    // If we're not on homepage, navigate there first
    if (!isHomePage) {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Name */}
          <Link
            href="/"
            className="text-xl font-bold hover:text-primary transition-colors"
          >
            Tomas Hrstka
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {isHomePage ? (
              <>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-sm hover:text-primary transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection('cv')}
                  className="text-sm hover:text-primary transition-colors"
                >
                  CV
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/#hero"
                  className="text-sm hover:text-primary transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/#cv"
                  className="text-sm hover:text-primary transition-colors"
                >
                  CV
                </Link>
              </>
            )}
            <Link
              href="/blog"
              className="text-sm hover:text-primary transition-colors"
            >
              Blog
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-accent rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <div className="px-4 py-4 space-y-3">
            {isHomePage ? (
              <>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="block w-full text-left px-3 py-2 hover:bg-accent rounded-md transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection('cv')}
                  className="block w-full text-left px-3 py-2 hover:bg-accent rounded-md transition-colors"
                >
                  CV
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/#hero"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 hover:bg-accent rounded-md transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/#cv"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 hover:bg-accent rounded-md transition-colors"
                >
                  CV
                </Link>
              </>
            )}
            <Link
              href="/blog"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 hover:bg-accent rounded-md transition-colors"
            >
              Blog
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
