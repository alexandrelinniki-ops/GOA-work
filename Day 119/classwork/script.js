// 0)
// ააწყვეთ ერთკომპონენტიანი (ან მცირე სტრუქტურის) ჩანაწერების აპლიკაცია, სადაც მომხმარებელს შეუძლია:
// ახალი ჩანაწერის დამატება (useState)
// ჰქონდეს <input> ველი ტექსტისთვის.
// ცარიელი (ან მხოლოდ ჰარებიანი) ტექსტის დამატება არ უნდა მოხდეს.
// დამატების შემდეგ <input> ველი უნდა გასუფთავდეს.
// ჩანაწერების სია და წაშლა (useState)
// ჩანაწერები გამოჩნდეს სიად.
// თითოეულ ჩანაწერს ჰქონდეს „წაშლა“ ღილაკი.
// გამოჩნდეს სულ რამდენი ჩანაწერია სიაში (მაგ.: სულ ჩანაწერი: 3).
// მარტივი ფილტრი ან მონიშვნა (useState)
// თითოეულ ჩანაწერს შეეძლოს „მნიშვნელოვნად“ მონიშვნა (toggle), და იყოს ღილაკი/ჩექბოქსი: 
// „მხოლოდ მნიშვნელოვანი“.
// მცირე useEffect ფუნქციონალი (აქცენტი ნაკლებად, მაგრამ სწორი dependency array-ით)
// useEffect #1: როცა ჩანაწერების მასივი (notes) იცვლება, განახლდეს ბრაუზერის ჩანართის სათაური (document.title), 
// მაგალითად: ჩანაწერები (2) ან ჩანაწერები (ცარიელი).
// useEffect #2 (მარტივი სტატუს-შეტყობინება + cleanup): 
// ახალი ჩანაწერის დამატებისას გამოჩნდეს ტექსტი "შენახულია!", რომელიც 2 წამში თავისით გაქრება (setTimeout და clearTimeout cleanup ფუნქციაში).


import { useState, useEffect } from "react"

export default function App() {
  const [notes, setNotes] = useState([])
  const [text, setText] = useState("")
  const [message, setMessage] =  useState("")
  const [important, setImportant] = useState(false)

  function addNote() {
    if (text.trim() === "") {
      return text
    }

    const newNote = {
      id: Date.now(),
      text: text.trim(),
      important: important
    }

    setNotes([notes])
    setText("")
    setMessage("")
    setImportant(false)
    
  }

  function deleteNote(id) {
    setNotes(notes.filter((n) => n.id !== id))
  }

  function toggleImportant(id) {
    setNotes(notes.map((note) => note.id === id ? {note, important: !note.important} : note))
  }

  useEffect(() => {
    document.title = `${notes.length}`
  }, [notes])

  useEffect(() => {
    if (!message) {
      return 
    }

    const timer = setTimeout(() => setMessage(""), 2000)

    return () => clearTimeout(timer)

    
  }, [message])
  
  const shownNotes = notes.filter((note) => note.important)
  
  return (
    <div>
      <input value="text" onChange={(e) => setText(e.target.value)}/>

      <label>
        <input type="checkbox" onChange={(e) => setImportant(e.target.checked)}/>
      </label>

      <button onClick={addNote}>Add</button>
      
      <p>{message}</p>

      <div>
        <label>
          <input type="checkbox" onChange={(e) => setImportant(e.target.checked)}/>
        </label>

        <p>{notes.length}</p>

        <div>
          <ul>
            {shownNotes.map((note) => (
              <li key={note.id}>
                <span>{note.text}</span>
                <button onClick={() => toggleImportant(note.id)}></button>
                <button onClick={() => deleteNote(note.id)}></button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )

}
