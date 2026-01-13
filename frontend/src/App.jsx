import { useState } from 'react'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'


function App() {
  const [title, setTitle] = useState("")
  const [content,setContent]= useState("")
  const [notes,setNotes]=useState([])

  let getNote=async()=>{
   let response = await axios({
      method:'get',
      url:'http://localhost:5000/notes',
    })
    setNotes(response.data.data);
  }

  let addNote = async()=>{
    await axios({
      method:'post',
      url:'http://localhost:5000/add',
      data:{
        id:Math.random().toString(),
        title:title,
        content:content,
      }
    })
    setTitle('')
    setContent('')
    getNote()
  }

useEffect(() => {
  getNote()
}, [])

  



  return (
    <>
      <div className="container">
        <form action="">
          <h1>Notes</h1>
        <input type="text" placeholder='Title' 
        value={title} 
        onChange={(e)=>{setTitle(e.target.value)}} />

        <textarea rows={10} cols={65} placeholder='Content'
        content={content}
        value={content}
        onChange={(e)=>{setContent(e.target.value)}}></textarea>
        <button onClick={addNote}>ADD NOTE</button>
      </form>
      <div className="display">
        {notes.map((elem)=>{
          return(
            <div key={elem.id}>
            <h2>{elem.title}</h2>
            <p>{elem.content}</p>
            </div>
            
          )
        })}
      </div>
      </div>
      
    </>
  )
}

export default App
