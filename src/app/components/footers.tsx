import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/book.ico';

const Footer = () => {
  return (
    <footer className="mt-16 bg-[#0f172a] text-slate-300 border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <Image src={logo} alt="Book Vibe Logo" width={30} height={30} />
              <span>Book Vibe</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Discover timeless classics, track your reading journey, and curate
              a personal bookshelf worth revisiting.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/Books"
                  className="text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  All Books
                </Link>
              </li>
              <li>
                <Link
                  href="/listedBook"
                  className="text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  Listed Books
                </Link>
              </li>
              <li>
                <Link
                  href="/readBooks"
                  className="text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  Pages to Read
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Reading Lists
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/listedBook"
                  className="text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  Read Books
                </Link>
              </li>
              <li>
                <Link
                  href="/listedBook"
                  className="text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/Books"
                  className="text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  Top Rated
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Note */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Stay Updated
            </h3>
            <p className="text-sm text-slate-400 mb-3">
              Get fresh reading picks straight to your shelf.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="input input-sm w-full rounded-xl bg-white/10 border border-white/15 text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-emerald-400/60"
              />
              <button
                type="button"
                className="btn btn-sm rounded-xl border-0 bg-emerald-500 text-[#0f172a] hover:bg-emerald-400 font-semibold px-4"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Book Vibe. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;