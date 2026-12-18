"use client";

import { BooksContext } from "@/content/BooksContext";
import { IBook } from "@/types/books.type";
import Link from "next/link";
import React, { useContext, useState } from "react";
import Image from "next/image";

type SortField = "rating" | "pages" | "year";

const tagPalette = [
  "bg-emerald-500/15 text-emerald-700 border-emerald-400/30",
  "bg-slate-200/80 text-slate-700 border-slate-300",
  "bg-sky-500/15 text-sky-700 border-sky-400/30",
  "bg-amber-500/15 text-amber-700 border-amber-400/30",
];

const ModernBookRow = ({ book }: { book: IBook }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group relative bg-white/95 rounded-2xl border border-slate-200/90 p-4 sm:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)] flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center">
      {/* Book Cover */}
      <div className="relative w-full sm:w-36 h-44 sm:h-40 shrink-0 rounded-xl bg-gradient-to-br from-[#0f172a]/10 via-slate-200/80 to-emerald-500/10 flex items-center justify-center p-3 overflow-hidden">
        <div className="relative z-10 h-32 aspect-[2/3] rounded-r-md rounded-l-xs shadow-[6px_10px_18px_rgba(15,23,42,0.28)] group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-300 overflow-hidden bg-slate-200 flex items-center justify-center">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/35 via-white/20 to-transparent z-20 pointer-events-none" />
          {imgFailed || !book.image ? (
            <div className="w-full h-full bg-[#0f172a] text-slate-100 flex flex-col items-center justify-center p-2 text-center">
              <span className="text-[9px] uppercase tracking-widest text-emerald-300 font-semibold">
                No Cover
              </span>
              <span className="text-[11px] font-bold mt-1 line-clamp-3">
                {book.bookName}
              </span>
            </div>
          ) : (
            <Image
              src={book.image}
              alt={book.bookName}
              width={180}
              height={260}
              unoptimized
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 w-full flex flex-col justify-between gap-3.5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-[#0f172a] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 mb-1.5">
                {book.category}
              </span>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                {book.bookName}
              </h3>
            </div>

            <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-400/40 px-2.5 py-1 text-xs font-bold text-amber-700">
              <span>★</span>
              <span>{book.rating}</span>
            </span>
          </div>

          <p className="text-sm text-slate-600 mt-1">
            by{" "}
            <span className="font-semibold text-slate-800">{book.author}</span>
            {book.publisher && (
              <span className="text-slate-400"> • {book.publisher}</span>
            )}
          </p>

          {book.tags && book.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {book.tags.map((tag, idx) => (
                <span
                  key={`${book.bookId}-${tag}`}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    tagPalette[idx % tagPalette.length]
                  }`}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Metadata & Action */}
        <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <span>
              <strong className="font-semibold text-slate-900">
                {book.totalPages}
              </strong>{" "}
              pages
            </span>
            <span className="h-3 w-px bg-slate-300" />
            <span>
              Published{" "}
              <strong className="font-semibold text-slate-900">
                {book.yearOfPublishing}
              </strong>
            </span>
          </div>

          <Link
            href={`/Books/${book.bookId}`}
            className="btn btn-sm rounded-xl bg-[#0f172a] hover:bg-emerald-500 text-white hover:text-[#0f172a] border-0 px-4 font-semibold shadow-sm transition-colors"
          >
            Read Details →
          </Link>
        </div>
      </div>
    </article>
  );
};

const ModernEmptyState = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/90 py-14 px-6 text-center">
      <p className="text-base font-bold text-slate-800">{title}</p>
      <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">{subtitle}</p>
      <Link
        href="/"
        className="inline-block mt-5 btn btn-sm rounded-xl bg-[#0f172a] hover:bg-emerald-500 text-white hover:text-[#0f172a] border-0 px-5 font-semibold shadow-sm transition-colors"
      >
        Browse Library
      </Link>
    </div>
  );
};

const ListedBook = () => {
  const { readBooks = [], wishlist = [] } = useContext(BooksContext);
  const [sortField, setSortField] = useState<SortField>("rating");

  const sortBooks = (books: IBook[]) => {
    const copy = [...books];
    if (sortField === "rating") {
      return copy.sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    if (sortField === "pages") {
      return copy.sort((a, b) => Number(b.totalPages) - Number(a.totalPages));
    }
    return copy.sort(
      (a, b) => Number(b.yearOfPublishing) - Number(a.yearOfPublishing)
    );
  };

  const sortedReadBooks = sortBooks(readBooks);
  const sortedWishlist = sortBooks(wishlist);

  return (
    <section className="container mx-auto px-4 py-10 max-w-4xl">
      {/* Header Card matched to Deep Slate -> Cool Mist */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] border border-white/10 p-8 sm:p-10 mb-6 shadow-xl text-white">
        <div className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-14 left-1/3 h-40 w-40 rounded-full bg-sky-400/15 blur-3xl" />

        <div className="relative z-10">
          <span className="inline-block rounded-full bg-white/10 backdrop-blur-sm border border-emerald-400/30 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300">
            Reading Collection
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
            Listed Books
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-lg">
            Your finished reads and bookmarked titles in one clean, organized
            shelf.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-border">
        <input
          type="radio"
          name="listed_books_tabs"
          className="tab font-bold text-white/90 checked:text-emerald-300"
          aria-label={`Read Books (${readBooks.length})`}
          defaultChecked
        />
        <div className="tab-content border border-slate-200/80 bg-[#f8fafc]/95 backdrop-blur-sm rounded-b-2xl rounded-tr-2xl p-4 sm:p-6 shadow-lg">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-100/90 px-4 py-2.5">
            <span className="text-xs font-semibold text-slate-700">
              Showing {sortedReadBooks.length} read{" "}
              {sortedReadBooks.length === 1 ? "book" : "books"}
            </span>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span>Sort by</span>
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as SortField)}
                className="select select-sm rounded-lg border-slate-300 bg-white text-slate-800 focus:border-emerald-500"
              >
                <option value="rating">Rating</option>
                <option value="pages">Number of Pages</option>
                <option value="year">Published Year</option>
              </select>
            </label>
          </div>

          {sortedReadBooks.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {sortedReadBooks.map((book: IBook) => (
                <ModernBookRow key={book.bookId} book={book} />
              ))}
            </div>
          ) : (
            <ModernEmptyState
              title="No books marked as read yet"
              subtitle="Books you finish and add to your read list will appear here."
            />
          )}
        </div>

        <input
          type="radio"
          name="listed_books_tabs"
          className="tab font-bold text-white/90 checked:text-emerald-300"
          aria-label={`Wishlist Books (${wishlist.length})`}
        />
        <div className="tab-content border border-slate-200/80 bg-[#f8fafc]/95 backdrop-blur-sm rounded-b-2xl rounded-tr-2xl p-4 sm:p-6 shadow-lg">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-100/90 px-4 py-2.5">
            <span className="text-xs font-semibold text-slate-700">
              Showing {sortedWishlist.length} wishlist{" "}
              {sortedWishlist.length === 1 ? "book" : "books"}
            </span>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span>Sort by</span>
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as SortField)}
                className="select select-sm rounded-lg border-slate-300 bg-white text-slate-800 focus:border-emerald-500"
              >
                <option value="rating">Rating</option>
                <option value="pages">Number of Pages</option>
                <option value="year">Published Year</option>
              </select>
            </label>
          </div>

          {sortedWishlist.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {sortedWishlist.map((book: IBook) => (
                <ModernBookRow key={book.bookId} book={book} />
              ))}
            </div>
          ) : (
            <ModernEmptyState
              title="Your wishlist is empty"
              subtitle="Save books from any book page to keep track of what to read next."
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default ListedBook;