function fetchFruitData()
{
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve(['apple','mango','banana'])
        }, 3000);

    });
}
let fruitResource={
    data:null,
    read()
    {
        if(this.data !==null)
            return this.data;
        throw fetchFruitData().then(results=>this.data=results);
    }
}

function Fruits()
{
   const fruits=fruitResource.read();
  
    return(
        <>
        <h2>Name Of The Fruits:</h2>
        <ul>
            {
                fruits.map((fruit,index)=>(
                    <li key={index}>{fruit}</li>
                ))
            }
        </ul>
        </>
    );
}
export default Fruits;