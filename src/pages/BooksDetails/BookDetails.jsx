import React, {  useContext} from 'react';
import { useLoaderData, useParams, } from 'react-router';
import { BookContext } from '../../Context/BookProvider';


// const bookPromise = fetch("../../../public/booksData.json").then((res)=> res.json());

const BookDetails = () => {
    // const params = useParams();
    // router er path theke
    const {bookId: bookParamsId} = useParams();
    // console.log(bookParamsId, "bookParamsId");
    // const books = use(bookPromise);

    // Router er loader theke data fetch kora
    const books = useLoaderData();
    // console.log(books);

    const expectedBooks = books.find((book)=> book.bookId === Number(bookParamsId));
    // console.log(expectedBooks, "exceptedBook");

    const { bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing} = expectedBooks;

    const {handleMarkAsRead, storedBooks, handleWishList} = useContext(BookContext);
    console.log("Book context", handleMarkAsRead, storedBooks);

   

    return (
        <div className='w-11/12 mx-auto my-10'>
            <div className="grid grid-cols-2 justify-between items-center bg-base-100 shadow-sm h-125">
  <figure className='w-full flex justify-center items-center bg-gray-100 h-full rounded-2xl '>
    <img
      src={image}
      alt="Album"
      className='h-64'
      />
  </figure>
  <div className="card-body space-y-1">
    <h2 className="card-title text-2xl">{bookName}</h2>
    <h2 className="card-title">By : {author}</h2>
    <p className='py-1 border-y'>{category}</p>
    <p className=''>Review : {review.slice(0, 400)}...</p>
    <div className='flex items-center'>
        <p className='font-bold grow-0 mr-2 flex-wrap'>Tag</p>
        {
            tags.map((tag, ind)=>(
                <div key={ind} className='badge text-green-500 text-md bg-gray-100 font-semibold p-3 rounded-full'>#{tag}</div>
            ))
        }
    </div>
    <div className="border-t flex-col space-y-3">
        <div className='flex justify-between items-center'>
        <span>Number of pages </span> <span className='font-bold'>{totalPages}</span>
        </div>
        <div className='flex justify-between items-center '>
        <span>Publisher </span> <span className='font-bold'>{publisher}</span>
        </div>
        <div className='flex justify-between items-center '>
        <span>Year of publishing </span> <span className='font-bold'>{yearOfPublishing}</span>
        </div>
        <div className='flex justify-between items-center'>
        <span>Ratings </span> <span className='font-bold'>{rating}</span>
        </div>
        <div>
      <button onClick={()=> handleMarkAsRead(expectedBooks)} className="btn mr-5">Read</button>
      <button onClick={()=> handleWishList(expectedBooks)} className="btn btn-primary">Wishlist</button>

        </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default BookDetails;