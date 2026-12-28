import { useState } from "react";

const Box = (props) => {

    const [box, setBox] = useState("");

    const [color, setColor] = useState([]);

    const handleColor = (e) => {
        e.preventDefault();
        setColor([...color, box]);   
        setBox("");

    };
    
    
    return (
        
        <div>
            <form onSubmit={handleColor}>
                <label>Color Box: </label>
                <input value={box} onChange={(e) => setBox(e.target.value)} />
                <button>Add</button>
            {color.map((color) => {
               return (<div style= {{width:"150px", height:"150px", backgroundColor: color}}></div>)
            })};
            </form>
            </div>

        

            
        
    );

}

export default Box;