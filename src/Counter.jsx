import { useState } from "react";

export default function Counter(){
    const [count, setCount] = useState(0);

    const stateHandle = ()=> {
        setCount(count + 1);
    }

    const counterStyle = {
        border: '2px solid yellow'
    }
    
    return(
        <div style={counterStyle}>
            <h3>Count: {count}</h3>
            <button onClick={stateHandle}>Add</button> <br /> <br />
        </div>
    )
}