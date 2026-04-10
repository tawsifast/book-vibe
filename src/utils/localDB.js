import { LiaCocktailSolid } from "react-icons/lia";

const getAllReadListFromLocalDB = () =>{
    const allReadList = localStorage.getItem("readList");
    // console.log(allReadList,"Read list form local DB");

    if(allReadList) return JSON.parse(allReadList);

    return [];
};

const addReadListToLocalDB = (book) => {
    const allBooks = getAllReadListFromLocalDB();
    const isAlreadyExist = allBooks.find((bk) => bk.bookId === book.bookId);
    if(!isAlreadyExist){

        allBooks.push(book);
        localStorage.setItem("readList", JSON.stringify(allBooks))
    }
}

export {getAllReadListFromLocalDB, addReadListToLocalDB}