import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [six, setSix] = useState(0);

    const SingleRun = () => {
        const updatedRun = runs + 1;
        setRuns(updatedRun);
    }

    const fourRun = () => {
        const updatedRun = runs + 4;
        setRuns(updatedRun);
    }

    const sixRun = () => {
        setSix(six+1);
        const updatedRun = runs + 6;
        setRuns(updatedRun);

    }
    return(
        <div>
            {
                runs>50 && <p>You did half-century</p>
            }
            <h2>Score: {runs} <span>Six: {six}</span> </h2>
            <button onClick={SingleRun} style={{marginRight:10}}>Single</button> 
            <button onClick={fourRun} style={{marginRight:10}}>Four</button>
            <button onClick={sixRun}>Six</button>
            <br /><br />
        </div>
    )
}