// pages/Home.jsx
//import components
import  "../components/Home.css";
import Button from "../components/Button.jsx"; 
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
                <div className="child sorting-hat">
                    <h2> The Sorting Hat</h2>
                    <h3> Click the hat to be sorted in a Hogwarts House </h3>
                    <Button 
                        onClick={() => handleClick("house")} 
                        text={wizardEmoji}
                    />
                   <p>
                        {house.emoji} {house.name} {house.emoji} {house.description}
                    </p>                  
                </div>

                <div className="child prediction-card">
                    <h2> {crystalBallEmoji} Trelawney's Predictions {crystalBallEmoji}</h2>
                    <h3> Click the crystal ball for a prediction </h3>
                    <Button 
                        onClick={() => handleClick("prediction")} 
                        text={crystalBallEmoji}
                    />
                    <p>{prediction}
                   </p> 
               </div>

                <div className="child patronus-card">
                <h2>  Patronus Charm  </h2>
                    <h3> Find your patronus </h3>
                    <Button 
                        onClick={() => handleClick("patronus")} 
                        text={wandEmoji}
                    />
                    <p>
                        {patronus.emoji} {patronus.name}
                    </p>                  
                </div>

                <div className="child magical-pet">
                <h2>  Magical Pets </h2>
                    <h3> Find your magical pet </h3>
                    <Button 
                        onClick={() => handleClick("pets")} 
                        text= {petEmoji}
                    />
                    <p>  {pet.name} {pet.emoji} </p>
                </div>
            </div>
        </main>
    </>);
    
}
  