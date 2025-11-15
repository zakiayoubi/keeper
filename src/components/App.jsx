import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {

  const [notes, setNotes] = useState([])

  function receiveNote(noteTitle, noteContent) {
    setNotes((prevValues) => {
      return [
        ...prevValues, {title: noteTitle, content: noteContent}
      ]
      
    })
  }

  function handleDelete(id) {
    setNotes((prevValues) => {
      return prevValues.filter((note, index) => {
        return index !== id
      })
    })
  }

  return (
    <div>
      <Header />
      <CreateArea
      onReceive={receiveNote}
      />
      {notes.map((note, index) => {
        return <Note 
        id={index} 
        key={index} 
        title={note.title} 
        content={note.content} 
        onDelete={handleDelete} 
        />
      })}
      <Footer />
    </div>
  );
}

export default App;
