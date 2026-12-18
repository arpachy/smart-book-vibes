import React from 'react';
import logo from '@/assets/book.ico';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/10 text-slate-100 shadow-sm">
      <div className="navbar container mx-auto px-4">
        <div className="navbar-start">
          {/* Mobile Dropdown */}
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost text-slate-100 hover:bg-white/10 lg:hidden"
            >
              <svg
                aria-label="Menu"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-[#0f172a] border border-white/10 text-slate-100 rounded-2xl z-50 mt-3 w-52 p-2 shadow-xl"
            >
              <li>
                <Link href="/" className="hover:bg-white/10 rounded-lg">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/listedBook" className="hover:bg-white/10 rounded-lg">
                  Listed Books
                </Link>
              </li>
              <li>
                <Link href="/Books" className="hover:bg-white/10 rounded-lg">
                  Books
                </Link>
              </li>
              <li>
                <Link href="/readBooks" className="hover:bg-white/10 rounded-lg">
                  Pages to Read
                </Link>
              </li>
            </ul>
          </div>

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white hover:opacity-90 transition-opacity"
          >
            <Image src={logo} alt="Book Vibe Logo" width={30} height={30} />
            <span>Book Vibe</span>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1.5 px-1 text-sm font-medium">
            <li>
              <Link
                href="/"
                className="rounded-xl border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/15 hover:text-emerald-200 px-4 transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/listedBook"
                className="rounded-xl text-slate-200 hover:bg-white/10 hover:text-white px-4 transition-colors"
              >
                Listed Books
              </Link>
            </li>
            <li>
              <Link
                href="/Books"
                className="rounded-xl text-slate-200 hover:bg-white/10 hover:text-white px-4 transition-colors"
              >
                Books
              </Link>
            </li>
            <li>
              <Link
                href="/readBooks"
                className="rounded-xl text-slate-200 hover:bg-white/10 hover:text-white px-4 transition-colors"
              >
                Pages to Read
              </Link>
            </li>
          </ul>
        </div>

        {/* Auth Buttons */}
        <div className="navbar-end gap-2">
          <button
            type="button"
            className="btn btn-sm rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 px-4 font-semibold"
          >
            Sign In
          </button>
          <button
            type="button"
            className="btn btn-sm rounded-xl border-0 bg-slate-100 text-[#0f172a] hover:bg-white px-4 font-semibold shadow-sm"
          >
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;