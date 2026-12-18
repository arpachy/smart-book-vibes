import { IBook } from '@/types/books.type';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface BookCardProps {
    book: IBook;
}

const BookCard = ({ book }: BookCardProps) => {
    return (
        <div className="group relative bg-base-100 rounded-2xl border border-base-300/70 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            {/* Top Cover Showcase */}
            <div>
                <div className="relative h-72 bg-gradient-to-br from-base-200 via-base-200/70 to-primary/10 flex items-center justify-center p-7 overflow-hidden">
                    <div className="w-36 h-36 bg-primary/15 rounded-full blur-2xl absolute" />

                    <span className="absolute top-4 left-4 badge bg-base-100/90 backdrop-blur-md border-base-300 text-xs font-semibold px-3 py-2.5 shadow-sm">
                        {book.category}
                    </span>

                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-base-100/90 backdrop-blur-md border border-base-300 px-2.5 py-1 rounded-full shadow-sm text-xs font-bold">
                        <span className="text-amber-500 text-sm">★</span>
                        <span>{book.rating}</span>
                    </div>

                    <div className="relative z-10 h-52 aspect-[2/3] rounded-r-md rounded-l-sm shadow-[8px_12px_20px_rgba(0,0,0,0.22)] group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-300 overflow-hidden bg-base-300">
                        <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/30 via-white/20 to-transparent z-20 pointer-events-none" />
                        <Image priority
                            src={book.image}
                            alt={book.bookName}
                            height={600}
                            width={400}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <div className="p-6 pb-4">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                        {book.tags?.map((tag, index) => (
                            <span
                                key={index}
                                className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h3 className="text-xl font-bold text-base-content group-hover:text-primary transition-colors line-clamp-1">
                        {book.bookName}
                    </h3>

                    <p className="text-sm text-base-content/70 mt-1">
                        by <span className="font-semibold text-base-content/90">{book.author}</span>
                        {book.publisher && (
                            <span className="text-base-content/50"> • {book.publisher}</span>
                        )}
                    </p>

                    <p className="text-sm text-base-content/65 mt-3 line-clamp-2 leading-relaxed">
                        {book.review}
                    </p>
                </div>
            </div>

            <div className="px-6 py-4 bg-base-200/40 border-t border-base-200/80 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs font-medium text-base-content/70">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-wider text-base-content/45">
                            Pages
                        </span>
                        <span className="font-semibold text-base-content">
                            {book.totalPages}
                        </span>
                    </div>
                    <div className="h-6 w-px bg-base-300" />
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-wider text-base-content/45">
                            Published
                        </span>
                        <span className="font-semibold text-base-content">
                            {book.yearOfPublishing}
                        </span>
                    </div>
                </div>

                <Link href={`/Books/${book.bookId}`} className="group">
                    <button className="btn btn-primary btn-sm rounded-xl px-4 group-hover:shadow-md transition-all">
                        View Book
                        <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default BookCard;