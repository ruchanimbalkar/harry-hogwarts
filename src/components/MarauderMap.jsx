import "./MarauderMap.css";
export default function MarauderMap() {
  return (
    <div className="map-container">
      <div className="map-wrapper">
        {/* Marauder’s Map background */}
        <img
          src="./hogwartsmap.jpg"
          alt="Marauder's Map"
          className="map-background"
        />

        {/* Footsteps anchored to wrapper */}
        <div className="footsteps">Harry Potter 👣</div>
        <div className="footstep2">Hermione Granger 👣</div>
        <div className="footstep3">Ron Weasley 👣</div>
      </div>
    </div>
  );
}
