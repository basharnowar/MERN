import { useState } from 'react';
const PersonCard = (props) => {
    const [count, setCount] = useState({clickCount: props.age});

      const handleClick = () => {
        setCount({ ...count, clickCount: count.clickCount + 1 });
    }

    return(

        <div className="bg-white rounded-2xl shadow-md p-6 w-64 border border-gray-100">
            
          <h1 className="text-xl font-bold text-gray-800 mb-3">My name is {props.firstName} {props.lastName}</h1> 

            <p className="text-gray-600">age: {count.clickCount} </p>
            <button onClick = {handleClick}  className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 active:scale-95 transition">Happy Birthday!</button>
            
            <p className="text-gray-600 mb-4"> Hair color: {props.hairColor}</p>

           

        </div>
    );
}
export default PersonCard;