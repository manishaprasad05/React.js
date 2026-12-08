import {useState,useMemo} from "react";
function Maxno()
{
    const [numbers,setNumbers]=useState([10,25,5,40,15]);
    const [count,setCount]=useState(0);

    const maxNumbers=useMemo(()=>{
        console.log("Finding Highest Numbers..");
        return Math.max(...numbers);
    }, [numbers]);
    return(
        <div style={{padding:"20px"}}>
            <h2>React Performance Optimization</h2>
            <p>Numbers:{numbers.join(',')}</p>
            <p>
                Highest numbers in list: <strong>{maxNumbers}</strong>
            </p>
            <button onClick={()=> setNumbers([...numbers,50])}>
            Add 50</button>
            <p>Counter:{count}</p>
            <button onClick={()=> setCount(count+1)}>
            Increase Counter</button>
        </div>
    )
}
export default Maxno;