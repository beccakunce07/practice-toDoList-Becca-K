import React from "react";

const TodoList = () => {
    const taskList = [
        { id: 1, text: "Learn React" },
        { id: 2, text: "Build a project" },
        { id: 3, text: "Read documentation" }
    ]

  return (
    <div>
      <h1>Get To Dos</h1>
      <ul>
        {taskList.map(task => (
          <li key={task.id}>{task.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;




// Part 2: Combine Components in App.jsx
// 1. Import Components:
// Import the Header and ToDoList components into App.jsx.
// 2. Use Components:
// ○ Place the Header at the top of the app.
// ○ Add the ToDoList below the Header.
// Part 3: Add Styling
// 1. Update App.css:
// Add basic styles to make the app visually appealing:
// 1
// ○ Center the content.
// ○ Style the list items with custom bullet points or spacing.
// ○ Add padding and margins to create a clean layout