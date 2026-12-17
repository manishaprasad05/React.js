import { useFormStatus } from 'react-dom';
import './App.css';

// Child component
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button disabled={pending}>
      {pending ? 'submitting ....' : 'submit'}
    </button>
  );
}

function App() {
  async function handleFormAction(formData) {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    alert(`submitted : ${formData.get('nm')}`);
  }

  return (
    <>
      <form action={handleFormAction}>
        <input type="text" name="nm" placeholder="enter your name"/><br/>
        <SubmitButton></SubmitButton>
      </form>
    </>
  );
}

export default App;