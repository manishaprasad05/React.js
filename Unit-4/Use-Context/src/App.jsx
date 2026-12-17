
import './App.css';
import { createContext, use } from 'react';

const MyContext = createContext();

function Student() {
  const name = use(MyContext);

  return <h2>Welcome... {name}</h2>;
}

function App() {
  return (
    <>
      <MyContext.Provider value="Manisha">
        <Student />
      </MyContext.Provider>
    </>
  );
}

export default App;
