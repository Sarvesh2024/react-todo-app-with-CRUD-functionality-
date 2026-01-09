import React, { useEffect } from 'react'
import Todos from './Todos'
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'


const Form = ({ setTodos, todos,id , setId }) => {

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')


    const handleSubmit = (e) =>{
        e.preventDefault();
        // console.log(title, formData.description);
      
       if(id){
          updateById();
          setId('');
        } else {
              const obj = {
            id: uuidv4(),
            title,
            description
        }
            setTodos([...todos, obj]);
        }

        setTitle('');
        setDescription('');
    }

    useEffect(() =>{
        if(id){
            const updateData = todos.find((d) => d.id === id)
            if(updateData){
                setTitle(updateData.title);
                setDescription(updateData.description);
             }
        } else {
            setTitle('');
            setDescription('');
        }
    }, [id, todos])

    const updateById = () =>{
        const updateTodos = {
            title,
            description
        }
        setTodos((prevData)=>
          prevData.map((todo) => todo.id === id ?{...todo, ...updateTodos} : todo ))
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <div className='container my-5 text-center'
                    style={{ display: 'flex',
                    justifyContent: 'center', 
                    alignItems: 'center'
                    }}>

                    <input className='mx-2'
                        value={title}
                        type="text" name='todos'
                        placeholder='enter your todos to add todo'
                        onChange={e => setTitle(e.target.value)}
                    />
                    <input className='mx-2'
                        value={description}
                        type="text" name="description" id=""
                        placeholder='enter your description'
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    {
                        id && ( <button className='btn btn-warning'>Edit</button>)
                    }
                    {
                        !id && ( <button className='btn btn-primary'>Add Todo</button>)
                    }
                </div>
            </form>
        </>
    )
}

export default Form