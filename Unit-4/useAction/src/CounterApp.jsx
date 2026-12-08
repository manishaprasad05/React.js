import {useActionState} from 'react';
function CounterApp()
{
    async function increment(prevCount)
    {
        await new Promise(resolve=>setTimeout(resolve,2000));
        return prevCount + 1;
    }
    const[count,formAction,isPending]=useActionState(increment,1);
    return(
        <form action={formAction}>
            <p>Count:{count}</p>
            <button disabled={isPending}>
                {
                    isPending?'Incrementing....':'Increment'
                }
            </button>
        </form>
    );
}
export default CounterApp;