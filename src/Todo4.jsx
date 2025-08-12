// conditional rendering option 4 logical && operator
export default function Todo4({ task, isDone }) {
  return (
    <li>
      {task} {isDone && " : done"}
    </li>
  );
}
