import React, { createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { addReadListToLocalDB, getAllReadListFromLocalDB } from '../utils/localDB';

export const BookContext = createContext();


 const BookProvider = ({children}) => {

     const [readList, setReadList] = useState(()=> getAllReadListFromLocalDB());
     const [wishList, setWishlist] = useState([]);

    //  useEffect(()=>{
    //   const getReadListFromLocalDB = getAllReadListFromLocalDB();
    //   console.log(getReadListFromLocalDB,"ad list form local DB");
    //  },[])

    const handleWishList = (currentBook) =>{
        
        // step-1 : Store book id or book object
        // step-2 : Where to store
        // step-3 : array or collection
        // step-4 : if the book is already exist then show an alert or toast
        // step-5 : if not then add the book in the array or collection

        

        const isExistInReadList = readList.find((book)=> book.bookId == currentBook.bookId);

        if(isExistInReadList){
            toast.error("Already in Read List");
            return;
        }

        const isExistBook = wishList.find((book)=> book.bookId == currentBook.bookId);
        if(isExistBook){
            toast.error("Already in Wishlist");
        }else{
            setWishlist([...wishList, currentBook]);
            toast.success(`${currentBook.bookName} added to Wishlist`)
        }
        console.log(currentBook,readList,"idddd");
    }

    const handleMarkAsRead = (currentBook) =>{
        
        // step-1 : Store book id or book object
        // step-2 : Where to store
        // step-3 : array or collection
        // step-4 : if the book is already exist then show an alert or toast
        // step-5 : if not then add the book in the array or collection

        addReadListToLocalDB(currentBook);

        const isExistBook = readList.find((book)=> book.bookId == currentBook.bookId);
        if(isExistBook){
            toast.error("The book is already exist")
        }else{
            setReadList([...readList, currentBook]);
            toast.success(`${currentBook.bookName} is added to read list`)
        }
        console.log(currentBook,readList,"idddd");
    }

    const data ={
    readList, 
    setStoredBooks: setReadList,
    handleMarkAsRead,
    wishList,
    setWishlist,
    handleWishList,
}
    return <BookContext.Provider value={data}>
        {children}
    </BookContext.Provider>

}
export default BookProvider;