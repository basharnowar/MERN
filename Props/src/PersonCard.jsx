const PersonCard = (props) => {
    return(
        <div>
          <h1>My name is {props.firstName} {props.lastName}</h1> 

            <p>age: {props.age} </p>
            <p> Hair color: {props.hairColor}</p>

           

        </div>
    );
}
export default PersonCard;