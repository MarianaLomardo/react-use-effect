import {  useState, useEffect } from 'react'
import './App.css'

export default function Contador() {
  const [contador, setCount] = useState(0)

    
  useEffect(() => {
    document.title = `Contador: ${contador}`;
  }, [contador]);  

  useEffect(() => {
    console.log('O componente foi montado');
  
    return () => {
      console.log('O componente foi desmontado');
    };
  }, []);
  return (
    <>
      <div>
        <h1>{contador}</h1>
        <button onClick={() => setCount(contador + 1)} style={{ marginLeft: "10px"}}> + </button>  
        <button onClick={() => setCount(contador - 1)} style={{ marginLeft: "10px"}}> - </button>

      </div>
    </>
    );     
}


  