// conditional rendering option 1, 2 using if else
export default function Todo2({ task, isDone }) {
  if (isDone === true) {
    return <li>finished : {task}</li>;
  } else {
    return <li>work on: {task}</li>;
  }
}
