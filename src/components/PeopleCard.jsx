import "./PeopleCard.css";
export default function PeopleCard({character}){
    return(<>
            <div className="people-card">
                    <img src={character.image} />
                    <h2> {character.fullName} </h2>
                    <p> BirthDay : {character.birthdate} </p>
                    <h3> Hogwarts House : {character.hogwartsHouse}</h3>
                    <p>  Nickname : {character.nickname} </p>     
            </div>
    </>);
}
