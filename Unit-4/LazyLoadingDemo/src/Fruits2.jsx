function Fruits2()
{
    const fruits=['Kiwi','Mango','Gavava'];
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
export default Fruits2;