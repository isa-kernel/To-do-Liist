const todoList = [];

renderTodoList();

function renderTodoList(){

let todoListHTML = '';

todoList.forEach( (todoObject, index) => {
  const { name , dueDate } = todoObject;
  const html = `
  <div>${name}</div>
  <div>${dueDate}</div>
  <button  class="delete-todo-button js-delete-todo-button"> Delete </button> 
  
  `;
  todoListHTML += html;
});

/* >>>previous code
// .splice() remove elements anywhere in an array 
for(let i = 0; i < todoList.length; i++){
  const todoObject = todoList[i];
 // const name = todoObject.name;
  //const dueDate = todoObject.dueDate;
  const { name , dueDate } = todoObject;
  const html = `
  <div>${name}</div>
  <div>${dueDate}</div>
  <button onclick="
      todoList.splice(${i}, 1);
      renderTodoList();
    " 
    class="delete-todo-button"
    >Delete</button> 
  
  `;
  todoListHTML += html;
}
*/

//console.log(todoListHTML);

document.querySelector('.js-todo-list').innerHTML = todoListHTML;

document.querySelectorAll('.js-delete-todo-button')
  .forEach((deleteButton,index) => {
    deleteButton.addEventListener('click', () => {
      todoList.splice(index, 1);
      renderTodoList();
    })
  });
  

  };

document.querySelector('.js-add-todo-button').addEventListener('click', () => {
  addTodo();
});

function addTodo(){
const inputElement = document.querySelector('.js-name-input');

const name = inputElement.value;
//console.log(name);
const dateInputElement = document.querySelector('.js-due-date-input');
const dueDate = dateInputElement.value;

//.push() Adds one or more elements to the end of an array
todoList.push({
 // name: name,
  //dueDate: dueDate 
  //>>shorthand property syntax
  name,
  dueDate
});

inputElement.value = '';

renderTodoList();
}