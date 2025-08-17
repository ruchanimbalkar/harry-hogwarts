// pages/Books.jsx
//import components
import BookCard from "../components/BookCard.jsx";
import Button from "../components/Button.jsx";
import {useState} from "react";
export default function Books() {

    const [booksData, setBooksData] = useState(null);
    const potterAPIUrl = " https://potterapi-fedeperin.vercel.app/en/books";

    function handleClick() { 
        //Call API and get books data 
        fetch(potterAPIUrl) //res is for response, response will be converted to JSON
          .then((res) => res.json())
          //gets data from JSON
          .then(
            //Set the value of booksDatas variable to data using the function setBooksData
            (data) => {
              setBooksData(data);
              console.log('books data :', data);
            }
          ) //catch error and print error on console
          .catch((err) => console.error('API error:', err));
      }

    return (<>
        <h2> ✨ 📚 The Eight Magical Adventures of Harry Potter! 📚 ✨</h2>
        <main>
        {booksData !== null ? (
          <div className="wrapper">
            <BookCard books={booksData} />
          </div>
        ) : (
          
          <Button onClick={handleClick} text =" ✨ Click here to read the Adventures!✨" />
        )}
        </main>
    </>);
    
}
  