const TodoList = require('./src/todo');

const list = new TodoList();
list.add('Learn Git branching');
list.add('Set up the CI pipeline');
list.add('Write unit tests');
list.toggleComplete(1);

console.log('My To-Do List:');
list.list().forEach((item) => {
  const status = item.completed ? '[x]' : '[ ]';
  console.log(`${status} ${item.id}. ${item.title}`);
});
