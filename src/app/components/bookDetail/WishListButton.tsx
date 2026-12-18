"use client";


import { BooksContext } from "@/content/BooksContext";
import { IBook } from "@/types/books.type";
import React, { useContext } from 'react';
import { toast } from "react-toastify";

const WishListButton = ({ book }: { book: IBook}) => {
    const { wishlist  = [], setWishlist = () => {}  } = useContext(BooksContext);
    
    
    const handleAddToWishlist = () => {

        console.log("Add to Wishlist button clicked", book);
        setWishlist([...wishlist, book]);
        toast.success(`You have added "${book.bookName}" to your wishlist!`);
    };
    return (
          <button className="btn btn-primary px-5 py-2 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer" onClick={() => handleAddToWishlist()}>
          Add to Wishlist
        </button>  
        
    );
};

export default WishListButton;