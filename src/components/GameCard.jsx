import "./GameCard.css";
import Button from "../components/Button.jsx"; 
import "./BookCard.jsx";
export default function GameCard({className, headingTwo, headingThree, onClick, buttonText, result}){
   console.log("onClick : ", onClick)
    console.log("result : " ,result);
    return (<>
        <div className={className}>
                    <h2> {headingTwo}</h2>
                    <h3> {headingThree} </h3>
                    <Button 
                        onClick={onClick}
                        text={buttonText}
                    />
                    { (result.includes(undefined)) ? 
                    <p>
                      
                    </p>   
                    :  <p> {result} </p>   
                    }           
                </div>
    </>);
}