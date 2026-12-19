// პროექტის მიზანი: შექმენით React აპლიკაცია, სადაც მომხმარებელს შეეძლება დავალებების დამატება, ნახვა, დასრულებულად მონიშვნა და წაშლა.
// პროექტის განმავლობაში გამოიყენებთ useState-ს, Arrays-ს, Objects-ს, .map()-ს, .filter()-ს და Spread Operator-ს.

// 1. საწყისი მონაცემები
// შექმენით tasks state, რომელიც თავდაპირველად შეიცავს 3 დავალებას.
// თითოეულ დავალებას უნდა ჰქონდეს შემდეგი თვისებები:
// id — უნიკალური ნომერი.
// title — დავალების სახელი.
// subject — საგანი.
// completed — დასრულებულია თუ არა (true / false).
// მაგალითად:
// const [tasks, setTasks] = useState([
//   {
//     id: 1,
//     title: "მათემატიკის სავარჯიშოები",
//     subject: "მათემატიკა",
//     completed: false
//   },
//   {
//     id: 2,
//     title: "ინგლისურის ესე",
//     subject: "ინგლისური",
//     completed: true
//   },
//   {
//     id: 3,
//     title: "ისტორიის წაკითხვა",
//     subject: "ისტორია",
//     completed: false
//   }
// ]);

// app.jsx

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


// 2. დავალებების ჩვენება
// გამოიყენეთ .map(), რათა ეკრანზე გამოიტანოთ ყველა დავალება.
// თითოეულ დავალებაზე უნდა ჩანდეს:
// დავალების სახელი.
// საგანი.
// დასრულებულია თუ არა.
// დამატებითი მოთხოვნები:
// თითოეულ დავალებას ჰქონდეს საკუთარი ბარათი (Card).
// დასრულებული დავალებები განსხვავებული ფერით გამოჩნდეს.
// დასრულებული დავალებების სახელი გადახაზული იყოს.

// app.css

// * {
//   margin: 0;
//   padding: 0;
//   box-sizing: border-box;
// }

// body {
//   font-family: Arial, sans-serif;
//   background-color: #f1f1f1;
// }

// .container {
//   width: 80%;
//   margin: 50px auto;
//   text-align: center;
// }

// h1 {
//   margin-bottom: 25px;
// }

// .stats {
//   display: flex;
//   justify-content: center;
//   gap: 30px;
//   margin-bottom: 25px;
// }

// .stats p {
//   background-color: white;
//   padding: 15px;
//   border-radius: 10px;
// }

// .form {
//   margin-bottom: 30px;
// }

// input {
//   padding: 12px;
//   margin: 5px;
//   border: 1px solid #ccc;
//   border-radius: 5px;
// }

// button {
//   padding: 12px 15px;
//   margin: 5px;
//   border: none;
//   border-radius: 5px;
//   background-color: #4169e1;
//   color: white;
//   cursor: pointer;
// }

// button:hover {
//   background-color: #2748a5;
// }

// .tasks {
//   display: flex;
//   flex-wrap: wrap;
//   justify-content: center;
//   gap: 20px;
// }

// .card {
//   background-color: white;
//   width: 250px;
//   padding: 20px;
//   border-radius: 10px;
// }

// .card h3 {
//   margin-bottom: 10px;
// }

// .card p {
//   margin: 10px 0;
// }

// .completed {
//   background-color: #b8f5c5;
// }

// .completed h3 {
//   text-decoration: line-through;
// }


// 3. ახალი დავალების დამატება
// შექმენით ორი Input:
// დავალების სახელი.
// საგანი.
// დაამატეთ ღილაკი — „დამატება“.
// ღილაკზე დაჭერისას:
// შეამოწმეთ, რომ ორივე Input შევსებულია.
// შექმენით ახალი Object.
// დაამატეთ ახალი დავალება tasks Array-ში setTasks()-ის გამოყენებით.
// გაასუფთავეთ ორივე Input.
// მინიშნება: გამოიყენეთ Spread Operator (...), რათა ძველი დავალებები შეინარჩუნოთ და ახალი დაამატოთ.

// useState - მონაცემების შენახვა
// .map() - დავალებების ჩვენება და განახლება
// .filter() - დავალებების წაშლა და სტატისტიკა
// Date.now() - უნიკალური ID
// onClick - ღილაკზე დაჭერა
// onChange - Input-ის ცვლილება
// .length - დავალებების რაოდენობა


// 4. დავალების დასრულებულად მონიშვნა
// თითოეულ დავალებას დაამატეთ ღილაკი:
// თუ დავალება დაუსრულებელია — „დასრულება“.
// თუ დასრულებულია — „თავიდან დაწყება“.
// ღილაკზე დაჭერისას შესაბამისი დავალების completed მნიშვნელობა უნდა შეიცვალოს:
// false → true
// true → false
// მინიშნება: გამოიყენეთ .map() და Spread Operator.
// გაითვალისწინეთ, რომ უნდა შეიცვალოს მხოლოდ ის Object, რომლის id ემთხვევა არჩეული დავალების id-ს.

// app.jsx

function toggleTask(id) {
  setTasks(
    tasks.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }

      return task;
    })
  );
}


// 5. დავალების წაშლა
// თითოეულ დავალებას დაამატეთ ღილაკი — „წაშლა“.
// ღილაკზე დაჭერისას შესაბამისი დავალება უნდა გაქრეს ეკრანიდან.
// მინიშნება: გამოიყენეთ .filter().

// app.jsx

function deleteTask(id) {
  setTasks(tasks.filter(task => task.id !== id));
}


// 6. სტატისტიკა
// აპლიკაციის ზედა ნაწილში დაამატეთ სტატისტიკის სექცია, სადაც გამოჩნდება:
// სულ რამდენი დავალებაა.
// რამდენი დავალებაა დასრულებული.
// რამდენი დავალებაა დაუსრულებელი.
// მაგალითად:
// სულ: 8
// დასრულებული: 5
// დაუსრულებელი: 3
// სტატისტიკა ავტომატურად უნდა განახლდეს დავალებების დამატების, წაშლისა და დასრულებისას.
// მინიშნება: გამოიყენეთ .filter() და .length.

// app.jsx

const completed = tasks.filter(task => task.completed).length;

const uncompleted = tasks.filter(task => !task.completed).length;