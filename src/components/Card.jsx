import "./Card.css";
export default function Card({book}){
    return (<>
                <div className="book-card">
                    <img src={book.cover} />
                    <div className="text-content">
                        <h2> {book.title} </h2>
                        <h3> Original Title : {book.originalTitle}</h3>
                        <p> Release Date: {book.releaseDate} | Pages : {book.pages}</p>
                        <p> {book.description} </p>
                    </div>
                </div>
    </>);
}