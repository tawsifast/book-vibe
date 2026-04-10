import React, { useContext, useEffect, useState } from 'react';
import { BookContext } from '../../Context/BookProvider';
import BookCard from '../ui/BookCard';

const ListedWishList = ({sortingType}) => {
    const { readList, wishList } = useContext(BookContext);
       console.log("Book context", readList, wishList);

    const [filteredWishList, setFilteredWishList] = useState(wishList)
       
    useEffect(()=>{
        if(sortingType){
        if(sortingType ==="pages"){
            const storeData = [...wishList].sort((a,b)=> a.totalPages - b.totalPages);
            setFilteredWishList(storeData)
        }else if(sortingType === "rating"){
            const storeData = [...wishList].sort((a,b)=> a.rating - b.rating);
            setFilteredWishList(storeData)
            }
        }
       },[sortingType, wishList])

    if(filteredWishList.length === 0){
        return (
        <div className='h-[50vh] flex items-center justify-center bg-gray-100'>
            <h2 className='font-bold text-3xl'>No wish list data found</h2>
        </div>
        )
    }
    return (
           <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
               {
                   filteredWishList.map((book, ind)=>(
                       <BookCard key={ind} book={book}></BookCard>
                   ))
               }
           </div>
       );
   
};

export default ListedWishList;