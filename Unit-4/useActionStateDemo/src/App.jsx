import { useActionState } from 'react'

import './App.css'
async function formsubmit(prevState,formdata)
{
  await new Promise((resolve)=>setTimeout(resolve,2000));

  const name=formdata.get('nm');
  console.log("Name:",name);
  const email=formdata.get('email');

  if(!email||!email.includes('@'))
  {
    return {success:false,message:'Enter Valid Email Address!!'};
  }
  return {success:true,message:'Form Data Submited..'};
}
function App() {
  const [state,formAction,isPending]=useActionState(formsubmit,{success:false,message:''});

  return (
    <>
      <div>
        <form action={formAction}>
          <input type="text" name="nm" placeholder="Enter your name"/><br/>
          <input type="text" name="email" placeholder="Enter your email"/><br/>
          <button disabled={isPending}>
              {isPending? 'Incrementing...':'Increment'}
            </button>
            <p className={state.success?"success":"error"}>
              {state.message}
            </p>
        </form>
      </div>
    </>
  )
}

export default App
