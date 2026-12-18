
import React from 'react';
import page from '../page';
import { IBook } from '@/types/books.type';
import ReadButton from '@/app/components/bookDetail/ReadButton';
import WishListButton from '@/app/components/bookDetail/WishListButton';
import Image from 'next/image';
interface IBookDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

const getBooks = async () => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/bookData.json`, 
      );
    const data = await response.json();
    return data;
   } catch(error){
      console.error("Error fetching books data: ", error);
    return[];
    }
};


const BookDetailsPage = async ({ params }: IBookDetailsPageProps) => {
    const { id } = await params;
    const booksData = await getBooks();
    const book = booksData.find((book: IBook) => String(book.bookId) === String(id)) as IBook;

    console.log(book, "book");
    return (
<div className="container mx-auto px-4 py-10">
  <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col md:flex-row">
    <figure className="bg-slate-50 dark:bg-slate-800/60 p-6 flex items-center justify-center shrink-0">
      <Image 
        src={book.image}
        alt={book.bookName}
        width={400}
        height={600}
        priority
        className="w-64 h-96 object-cover rounded-xl shadow-lg hover:scale-[1.02] transition-transform duration-300"
       
      />
    </figure>

    <div className="card-body p-6 md:p-8 flex flex-col justify-between flex-1">
      <div className="space-y-4">
        {/* Category & Year */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
            {book.category}
          </span>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Published: <strong className="font-medium text-slate-700 dark:text-slate-200">{book.yearOfPublishing}</strong>
          </span>
        </div>

        {/* Book Title & Author */}
        <div>
          <h2 className="card-title text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {book.bookName}
          </h2>
          <p className="text-sm md:text-base font-medium text-indigo-600 dark:text-indigo-400 mt-1">
            by {book.author}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {book.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Review */}
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-4">
          {book.review}
        </p>

        {/* Metadata Grid */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-center sm:text-left">
          <div>
            <p className="text-xs text-slate-400">Pages</p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{book.totalPages}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Rating</p>
            <p className="text-sm font-semibold text-amber-500">★ {book.rating} / 5</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Publisher</p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate" title={book.publisher}>
              {book.publisher}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="card-actions justify-end items-center gap-3 pt-6 mt-4 border-t border-slate-100 dark:border-slate-800">
        <WishListButton book={book} />
        <ReadButton book={book} />

      </div>
    </div>
  </div>
</div>
    );
};

export default BookDetailsPage;