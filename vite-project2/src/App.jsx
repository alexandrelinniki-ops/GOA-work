import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


// Day 105

function App() {
    return (
        <div>
        <h1>გამარჯობა!</h1>
        <p>ეს არის ჩემი React Component.</p>
        <button>დააჭირე</button>
        </div>
    );
}

// export default App;

function Welcome() {
    return <h1>მოგესალმები!</h1>;
}

function Information() {
    return <p>ეს არის ჩემი React პროექტი.</p>;
}

function Whole() {
    return (
        <div>
        <Welcome />
        <Information />
        </div>
    );
}

// export default Whole;

function Greeting() {
    return <h1>Hello!</h1>;
}

function App() {
    const name = "Giorgi";

    return (
        <div>
        <h1>გამარჯობა, {name}!</h1>
        </div>
    );
}

// export default App;

// Day 106

function Greeting(props) {
    return <h1>Hello, {props.name}!</h1>;
}

function App() {
    return <Greeting name="Giorgi" />;
}

// export default App;

function User(props) {
    return (
        <div>
            <h1>Name: {props.name}</h1>
            <p>Age: {props.age}</p>
        </div>
    );
}

function App() {
    return <User name="Giorgi" age={18} />;
}

// export default App;

function Product(props) {
    return (
        <div>
            <h2>{props.title}</h2>
            <p>Price: {props.price} GEL</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <Product title="Laptop" price={2500} />
            <Product title="Phone" price={1200} />
            <Product title="Headphones" price={150} />
        </div>
    );
}

// export default App;

// Day 108

function Student(props) {
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Grade: {props.grade}</p>
    </div>
  );
}

// export default Student;

<Student name="Giorgi" age={16} grade="A" />

function Button(props) {
  return <button>{props.text}</button>;
}

// export default Button;

function Card(props) {
  return (
    <div className="card">
      {props.children}
    </div>
  );
}

// export default Card;

// Day 110 

import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  );
}

// export default Counter;

import React, { useState } from "react";

function Toggle() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {show && <h1>Hello React</h1>}
    </div>
  );
}

// export default Toggle;

import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  return (
    <div>
      <div
        style={{
          backgroundColor: color,
          width: "200px",
          height: "100px"
        }}
      ></div>

      <button onClick={() => setColor("red")}>
        Red
      </button>

      <button onClick={() => setColor("green")}>
        Green
      </button>

      <button onClick={() => setColor("blue")}>
        Blue
      </button>
    </div>
  );
}

// export default ColorChanger;

// Day 114

import React, { useState } from "react";

function Fruits() {
  const [fruits, setFruits] = useState([
    "Apple",
    "Banana",
    "Orange",
    "Mango"
  ]);

  return (
    <div>
      <h2>Fruits</h2>

      {fruits.map((fruit, index) => (
        <p key={index}>{fruit}</p>
      ))}
    </div>
  );
}

// export default Fruits;

import React, { useState } from "react";

function TodoList() {
  const [tasks, setTasks] = useState([
    "Study React",
    "Learn JavaScript"
  ]);

  function addTask() {
    setTasks([...tasks, "New Task"]);
  }

  return (
    <div>
      <h2>Todo List</h2>

      {tasks.map((task, index) => (
        <p key={index}>{task}</p>
      ))}

      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

// export default TodoList;

import React, { useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([
    "Giorgi",
    "Nika",
    "Alex",
    "Luka"
  ]);

  function deleteStudent(index) {
    setStudents(students.filter((student, i) => i !== index));
  }

  return (
    <div>
      <h2>Student List</h2>

      {students.map((student, index) => (
        <p key={index}>
          {student}

          <button onClick={() => deleteStudent(index)}>
            Delete
          </button>
        </p>
      ))}
    </div>
  );
}

// export default StudentList;

import React, { useState } from "react";

function ShoppingList() {
  const [products, setProducts] = useState(["Milk", "Bread"]);
  const [input, setInput] = useState("");

  function addProduct() {
    if (input.trim() !== "") {
      setProducts([...products, input]);
      setInput("");
    }
  }

  return (
    <div>
      <h2>Shopping List</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter product"
      />

      <button onClick={addProduct}>Add</button>

      {products.map((product, index) => (
        <p key={index}>{product}</p>
      ))}
    </div>
  );
}

// export default ShoppingList;

import React, { useState } from "react";

function CounterList() {
  const [numbers, setNumbers] = useState([1, 2, 3]);

  function addNumber() {
    setNumbers([...numbers, numbers.length + 1]);
  }

  function removeLast() {
    setNumbers(numbers.slice(0, -1));
  }

  return (
    <div>
      <h2>Counter List</h2>

      {numbers.map((number, index) => (
        <p key={index}>{number}</p>
      ))}

      <button onClick={addNumber}>Add Number</button>

      <button onClick={removeLast}>Remove Last</button>
    </div>
  );
}

// export default CounterList;


// Day 116

import React, { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "მათემატიკის სავარჯიშოები",
      subject: "მათემატიკა",
      completed: false
    },
    {
      id: 2,
      title: "ინგლისურის ესე",
      subject: "ინგლისური",
      completed: true
    },
    {
      id: 3,
      title: "ისტორიის წაკითხვა",
      subject: "ისტორია",
      completed: false
    }
  ]);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");

  function addTask() {
    if (title === "" || subject === "") {
      alert("შეავსეთ ორივე ველი!");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      subject: subject,
      completed: false
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setSubject("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  const completedTasks = tasks.filter(task => task.completed).length;
  const uncompletedTasks = tasks.filter(task => !task.completed).length;

  return (
    <div className="container">

      <h1>My To-Do List</h1>

      <div className="stats">
        <p>სულ: {tasks.length}</p>
        <p>დასრულებული: {completedTasks}</p>
        <p>დაუსრულებელი: {uncompletedTasks}</p>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="დავალების სახელი"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="საგანი"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <button onClick={addTask}>დამატება</button>
      </div>

      <div className="tasks">
        {tasks.map(task => (
          <div
            className={task.completed ? "card completed" : "card"}
            key={task.id}
          >
            <h3>{task.title}</h3>

            <p>საგანი: {task.subject}</p>

            <p>
              სტატუსი: {task.completed ? "დასრულებულია" : "დაუსრულებელია"}
            </p>

            <button onClick={() => toggleTask(task.id)}>
              {task.completed ? "თავიდან დაწყება" : "დასრულება"}
            </button>

            <button onClick={() => deleteTask(task.id)}>
              წაშლა
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

// export default App;

// Day 118 

import { useState, useEffect } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(count);
    }, [count]);

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

import { useState, useEffect } from "react";

export default function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <h1>{seconds} seconds</h1>
        </div>
    );
}

import { useState, useEffect } from "react";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    return (
        <div>
            <h1>Products</h1>

            {products.map(product => (
                <div key={product.id}>
                    <h2>{product.title}</h2>
                    <p>Price: ${product.price}</p>
                </div>
            ))}
        </div>
    );
}


// Day 119 classwork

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


// Day 121 classwork

// შექმენით react აპლიკაცია, სადაც გამოიყენებთ ქვემოთ მოცემულ fake store apiს. 
// წამოიღეთ ინფორმაცია useState და useEffect hookების გამოყენებით
// საიტზე გამოიიტანეთ ყველა პროდუქტის ფოტო, სახელი, ფასი და მოკლე აღწერა

import { useState, useEffect } from 'react'

export default function App() {
  const [products, setProducts] = useState([])
  const [load, setLoad] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products").then((res) => res.json()).then((data) => {
      setProducts(data)
      setLoad(false)
    }).catch((err) => {
      console.error(err)

      setLoad(false)
    })

    if(load) {
      return <h1>Loading ...</h1>
    }
  }, [])

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key = {product.id}>
          <img src={product.image} alt={product.title} />
          <h2>{product.title}</h2>
          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>
          <p>{product.description}</p>
        </div>
      ))}
    </div>
  )
}


// Day 121 homework

import { useState, useEffect } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => {
        setUsers(data);
      });
  }, []);

  return (
    <div>
      <h1>Users</h1>

      {users.map(user => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

import React, { useState, useEffect } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => response.json())
      .then(data => {
        setPosts(data);
      });
  }, []);

  return (
    <div>
      <h1>Posts</h1>

      {posts.map(post => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

