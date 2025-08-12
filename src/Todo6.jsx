const Todo6 = ({ task, isDone }) => {
  let listItem;
  if (isDone) {
    listItem = <li>finished : {task}</li>;
  } else {
    listItem = <li>work on : {task}</li>;
  }
  return listItem;
};

export default Todo6;
