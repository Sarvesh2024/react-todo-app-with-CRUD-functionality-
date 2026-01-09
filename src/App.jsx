import Form from './Form';
import  './App.css';
import { useState } from 'react';
import Todos from './Todos';

function App() {
    const [todos, setTodos] = useState([
      {id: 1, title:'this is brand new Title', description:'This is brand new description'},
      {id: 2, title:'this is brand new Title 2', description:'This is brand new description 2'},
      {id: 3, title:'this is brand new Title 3', description:'This is brand new description 3'},
    ]);

    const [id,setId] = useState('');
    console.log('this is id', id);
   const deleteTodo = (id) =>{
    setTodos(todos.filter((d) =>d.id != id));
   }

  return (
   <>
   <div className="container text-center ">
    <h1 className='my-5'>React To do List CRUD App</h1>

    {/* <button onClick={()=>deleteTodo(3)}> Test Delete</button> */}
   <Form
    todos={todos} 
    setTodos = {setTodos}
    id = {id}
    setId = {setId}/>
    
   <Todos todos={todos}  deleteTodo = {deleteTodo} setId = {setId} />
   </div>
   </>
  );
}

export default App;
