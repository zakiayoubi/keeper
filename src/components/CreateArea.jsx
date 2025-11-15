import React, { useState } from "react";

function CreateArea(props) {
  const [inputNote, setInputNote] = useState({title: "", content: ""})


  function handleAddNote(event) {
    event.preventDefault()
    props.onReceive(inputNote.title, inputNote.content) 
  }

  function handleNoteInput(event) {
    const {name, value} = event.target
    setInputNote((prevValues) => {
      return {...prevValues, [name]: value}
    })
    }
  

  return (
    <div>
      <form>
        <input
        onChange={handleNoteInput}
        name="title" 
        placeholder="Title" 
        value={inputNote.title}
        />
        <textarea 
        onChange={handleNoteInput}
        value={inputNote.content}
        name="content" 
        placeholder="Take a note..." 
        rows="3" 
        />
        <button
        onClick={handleAddNote}
        >Add</button>
      </form>
    </div>
  );
}
export default CreateArea;
