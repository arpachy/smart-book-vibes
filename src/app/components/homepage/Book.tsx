import { IBook } from '@/types/books.type';
import BookCard from '@/app/components/shared/BookCard';

const getBooks = async (): Promise<IBook[]> => {
    try{
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/bookData.json`, 
     );
      const data = await response.json();
        return data;
    } catch(error){
        console.error("Error fetching books data: ", error);
        return [];
    }
};        

const Book = async () => {
    const booksData = await getBooks();

    return (
        <section className="container mx-auto px-4 py-20">
            <div className="max-w-2xl mx-auto text-center mb-14">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Curated Library
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold mt-2 tracking-tight">
                    Discover Your Next Great Read
                </h2>
                <p className="text-base-content/65 mt-3 text-base">
                    Timeless classics, modern fiction, and unforgettable stories handpicked for you.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {booksData.slice(0, 6).map((book: IBook) => (
                    <BookCard key={book.bookId} book={book} />
                ))}
            </div>
        </section>
    );
};

export default Book;