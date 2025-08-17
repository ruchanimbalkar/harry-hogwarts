import CharacterCard from "../components/CharacterCard.jsx";
import Button from "../components/Button.jsx";
import {useState} from "react";
export default function Characters(){
    const [charactersData, setCharactersData] = useState(null);
    const potterAPIUrl = "https://potterapi-fedeperin.vercel.app/en/characters";
    
    function handleClick() { 
            //Call API and get books data 
            fetch(potterAPIUrl) //res is for response, response will be converted to JSON
              .then((res) => res.json())
              //gets data from JSON
              .then(
                //Set the value of booksDatas variable to data using the function setBooksData
                (data) => {
                  setCharactersData(data);
                  console.log( "characters data :", data);
                }
              ) //catch error and print error on console
              .catch((err) => console.error('API error:', err));
          }
    return (<>
        <h2> 🪄 The People who knew Harry Potter! ✨</h2>
           <main>
                {charactersData !== null ? (
                  <div className="wrapper">
                    <CharacterCard people={charactersData} />
                  </div>
                ) : (
                  <Button onClick={handleClick} text="✨ Click here to find the muggles, wizards, and squibs who knew Harry!" />
                )}
            </main>
    </>);

}