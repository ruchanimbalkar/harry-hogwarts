import PeopleCard from "./PeopleCard.jsx";
export default function CharacterCard({people}){
    return (<>
        <div className="character-card">
            {people.map((person,index) =>
                <PeopleCard character={person} key={"character_" + index}/>
            )}
        </div>
    </>);
}