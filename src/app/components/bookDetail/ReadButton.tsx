"use client";


import { BooksContext } from "@/content/BooksContext";
import { IBook } from "@/types/books.type";
import React, { useContext } from 'react';
import { toast } from "react-toastify";

const ReadButton = ({ book }: { book: IBook}) => {
    const { readBooks = [], setReadBooks = () => {} } = useContext(BooksContext);
    
    
    const handleReadBook = () => {

        console.log("Read Now button clicked", book);
        setReadBooks([...readBooks, book]);
        toast.success(`You have added "${book.bookName}" to your reading list!`);
    };
    return (
          <button className="btn btn-primary px-5 py-2 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer" onClick={() => handleReadBook()}>
          Read Now
        </button>  
        
    );
};

export default ReadButton;