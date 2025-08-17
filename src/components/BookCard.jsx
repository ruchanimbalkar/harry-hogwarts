import "./BookCard.css";
import Card  from "./Card.jsx";
export default function BookCard({books}){
    return (<>
       <div className="book-parent">
         {books.map((book ,index)=>
             <Card book={book} key ={"book_" + index} />
           )}
       </div>
    </>);
}