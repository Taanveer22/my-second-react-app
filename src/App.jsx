import "./App.css";
import Todo from "./Todo.jsx";
import Todo2 from "./Todo2.jsx";
import Todo3 from "./Todo3";
import Todo4 from "./Todo4";
import Todo5 from "./Todo5";
import Todo6 from "./Todo6";

function App() {
  return (
    <>
      <h1>Vite + React</h1>
      <h2>My Second React App</h2>
      <Todo task={"learn react"} isDone={true}></Todo>
      <Todo task={"expore core concepts"} isDone={false}></Todo>
      <Todo task={"try jsx syntax"} isDone={true}></Todo>
      <Todo2 task={"rendering 2"} isDone={true}></Todo2>
      <Todo3 task={"rendering 3"} isDone={false}></Todo3>
      <Todo4 task={"rendering 4"} isDone={true}></Todo4>
      <Todo5 task={"rendering 5"} isDone={false}></Todo5>
      <Todo6 task={"rendering 6"} isDone={true}></Todo6>
    </>
  );
}

export default App;
