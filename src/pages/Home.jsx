// pages/Home.jsx
//import components
import GameCard from "../components/GameCard.jsx"; 
//import data
import data from "../Data.js";
//import useState
import { useState } from "react";

export default function Home() {
    let crystalBallEmoji = String.fromCodePoint(0x1F52E);
    let wizardEmoji = String.fromCodePoint(0x1F9D9);
    const wandEmoji = String.fromCodePoint(0x1FA84);
    const petEmoji = String.fromCodePoint(0x1F43E);

    //Four useState variables to keep track of content (ok since this is a smaller project)
    const [house, setHouse] = useState({});
    const [prediction, setPrediction] = useState("");
    const [patronus, setPatronus] = useState({});
    const [pet, setPet] = useState({});


    function handleClick(button) {
        if (button === "house") {
            let i = Math.floor(Math.random() * (data.hogwartsHouses.length));
            setHouse(data.hogwartsHouses[i]);
        } else if (button === "prediction") {
            let i = Math.floor(Math.random() * (data.predictions.length));
            setPrediction(data.predictions[i]);
        } else if (button === "patronus") {
            let i = Math.floor(Math.random() * (data.patronuses.length));
            setPatronus(data.patronuses[i]);
        } else if (button === "pets") {
            let i = Math.floor(Math.random() * (data.pets.length));
            setPet(data.pets[i]);
        }  
     }

    return (<>
        <h2>⚡ Welcome to the Wizarding World of Harry Potter! ✨</h2>
        <main>
            <div className="parent">        
                <GameCard
                    className="child sorting-hat"
                    headingTwo = "The Sorting Hat"
                    headingThree ="Click the hat to be sorted in a Hogwarts House" 
                    onClick={() => handleClick("house")} 
                    buttonText = {wizardEmoji}
                    result= { `${house.emoji}  ${house.name}  ${house.emoji}  ${house.description}`}
                />

                <GameCard
                    className="child prediction-card"
                    headingTwo = {`${crystalBallEmoji} "Trelawney's Predictions" ${crystalBallEmoji}`}
                    headingThree ="Click the crystal ball for a prediction" 
                    onClick={() => handleClick("prediction")} 
                    buttonText={crystalBallEmoji}
                    result={prediction} 
                />

                <GameCard
                    className="child patronus-card"
                    headingTwo = "Patronus Charm"
                    headingThree ="Find your patronus" 
                    onClick={() => handleClick("patronus")} 
                    buttonText = {wandEmoji}
                    result={`${patronus.emoji}  ${patronus.name}`}
                />

                <GameCard
                    className="child magical-pet"
                    headingTwo = "Magical Pets"
                    headingThree ="Find your magical pet" 
                    onClick={() => handleClick("pets")} 
                    buttonText = {petEmoji}
                    result={`${pet.name} ${pet.emoji}`}
                />
    
            </div>
        </main>
    </>);
    
}
  