"use client";

import { IBook } from "@/types/books.type";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const tagPalette = [
  "bg-emerald-500/15 text-emerald-700 border-emerald-400/30",
  "bg-slate-200/80 text-slate-700 border-slate-300",
  "bg-sky-500/15 text-sky-700 border-sky-400/30",
  "bg-amber-500/15 text-amber-700 border-amber-400/30",
];

const Book = () => {
  const [booksData, setBooksData] = useState<IBook[]>([]);
  const [brokenIds, setBrokenIds] = useState<Record<string | number, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_SERVER_BASE_URL || "";
        const res = await fetch(`${baseUrl}/bookData.json`, { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`Failed to fetch bookData.json: ${res.status}`);
        }
        const data = await res.json();
        setBooksData(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load bookData.json:", err);
        setBooksData([]);
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);

  return (
    <section className="container mx-auto px-4 py-20">
      {/* Section Header */}
      <div className="max-w-2xl mx-auto text-center mb-14">
        <span className="inline-block rounded-full bg-[#0f172a]/90 border border-emerald-400/30 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300 shadow-xs">
          Curated Library
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mt-3 tracking-tight text-white">
          Discover Your Next Great Read
        </h2>
        <p className="text-slate-200/90 mt-3 text-base">
          Timeless classics, modern fiction, and unforgettable stories handpicked for you.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-96 rounded-2xl bg-white/70 animate-pulse border border-slate-200/80"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {booksData.map((book: IBook) => {
            const isBroken = brokenIds[book.bookId] || !book.image;

            return (
              <article
                key={book.bookId}
                className="group relative bg-white/95 rounded-2xl border border-slate-200/90 shadow-md hover:shadow-xl hover:border-emerald-400/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Top Cover Showcase */}
                <div>
                  <div className="relative h-72 bg-gradient-to-br from-[#0f172a]/10 via-slate-100 to-emerald-500/10 flex items-center justify-center p-6 overflow-hidden">
                    <span className="absolute top-4 left-4 rounded-full bg-[#0f172a] text-emerald-300 border border-white/10 text-xs font-semibold px-3 py-1.5 shadow-sm">
                      {book.category}
                    </span>

                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-amber-400/20 backdrop-blur-md border border-amber-400/40 px-2.5 py-1 rounded-full shadow-sm text-xs font-bold text-amber-700">
                      <span className="text-amber-500 text-sm">★</span>
                      <span>{book.rating}</span>
                    </div>

                    <div className="h-52 aspect-[2/3] rounded-md shadow-lg overflow-hidden bg-slate-200 flex items-center justify-center">
                      {isBroken ? (
                        <div className="w-full h-full bg-[#0f172a] text-slate-100 flex flex-col items-center justify-center p-3 text-center">
                          <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-semibold">
                            No Cover
                          </span>
                          <span className="text-xs font-bold mt-1 line-clamp-3">
                            {book.bookName}
                          </span>
                        </div>
                      ) : (
                        <Image
                          src={book.image}
                          alt={book.bookName}
                          height={260}
                          width={180}
                          unoptimized
                          onError={() =>
                            setBrokenIds((prev) => ({
                              ...prev,
                              [book.bookId]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </div>

                  {/* Book Content */}
                  <div className="p-6 pb-4">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {book.tags?.map((tag, idx) => (
                        <span
                          key={`${book.bookId}-${tag}`}
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            tagPalette[idx % tagPalette.length]
                          }`}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {book.bookName}
                    </h3>

                    <p className="text-sm text-slate-600 mt-1">
                      by{" "}
                      <span className="font-semibold text-slate-800">
                        {book.author}
                      </span>
                      {book.publisher && (
                        <span className="text-slate-400"> • {book.publisher}</span>
                      )}
                    </p>

                    <p className="text-sm text-slate-600/90 mt-3 line-clamp-2 leading-relaxed">
                      {book.review}
                    </p>
                  </div>
                </div>

                {/* Bottom Metadata Bar */}
                <div className="px-6 py-4 bg-slate-100/90 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400">
                        Pages
                      </span>
                      <span className="font-semibold text-slate-900">
                        {book.totalPages}
                      </span>
                    </div>
                    <div className="h-6 w-px bg-slate-300" />
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400">
                        Published
                      </span>
                      <span className="font-semibold text-slate-900">
                        {book.yearOfPublishing}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/Books/${book.bookId}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f172a] hover:bg-emerald-500 text-white hover:text-[#0f172a] text-xs font-semibold px-4 py-2 transition-colors shadow-sm"
                  >
                    View Book
                    <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Book;