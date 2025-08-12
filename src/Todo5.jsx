export default function Todo5({ task, isDone }) {
  return (
    <li>
      {task} {isDone || " : do it"}
    </li>
  );
}
