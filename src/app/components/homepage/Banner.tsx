import React from 'react';
import Image from 'next/image';
import bannerImage from '@/assets/hero_img.jpg';
import Link from 'next/link';

const Banner = () => {
  return (
    <section className="py-10 sm:py-14">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center rounded-3xl p-7 sm:p-10 lg:p-14 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border border-indigo-100/80 shadow-sm">
          {/* Very subtle soft glows */}
          <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-indigo-200/35 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-pink-200/35 blur-3xl" />

          {/* Left Content */}
          <div className="relative z-10 space-y-5 text-center md:text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase rounded-full bg-white/80 text-indigo-700 border border-indigo-200/70 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
              Curated Reading Picks
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 leading-snug tracking-tight">
              Books to freshen up{' '}
              <br className="hidden sm:inline" />
              <span className="relative inline-block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                your bookshelf
                <span className="absolute left-0 -bottom-1 h-0.5 w-full rounded-full bg-gradient-to-r from-indigo-400/70 to-pink-400/70" />
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto md:mx-0 leading-relaxed">
              Discover timeless classics and fresh reads to inspire your next chapter.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <Link
                href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/Books`}
                className="group inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                View the list
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Right Image Showcase */}
          <div className="relative z-10 flex items-center justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md group">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-200/60 via-purple-200/50 to-pink-200/60 blur-lg opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative rounded-2xl overflow-hidden shadow-lg ring-1 ring-slate-900/5 bg-white">
                <Image
                  src={bannerImage}
                  alt="Books banner"
                  priority
                  className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;