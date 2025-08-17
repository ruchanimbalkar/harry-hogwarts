  // pages/About.jsx
import {useState} from "react";
import Button from "../components/Button.jsx";
import MarauderMap from "../components/MarauderMap.jsx";
export default function About() {
  const [mapPic, setMapPic] = useState("");
  function handleClick(){
      setMapPic("./map.gif");
  }
    return (<>
      <h2> ⚡ About ⚡ </h2>
      <main>
        {mapPic !== "" ? (
                <MarauderMap/>
          ) : (
                <Button onClick={handleClick} text =" ✨ i solemnly swear that i'm up to no good ✨" />
              )}
      </main>
    </>);
}