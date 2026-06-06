// DOM selection
const addBtn    = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList  = document.getElementById('taskList');
const countMsg  = document.getElementById('countMsg');

// --- update count ---
updateCount = () => {
  const total = taskList.children.length;
  countMsg.textContent = total === 0 ? 'No tasks yet.' : `${total} task(s) listed.`;
}

// --- add task ---
addTask = () => {
  const text = taskInput.value.trim();
  if (text === '') return;

  // createElement + appendChild
  const li   = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;

  // click on text = mark done (classList.toggle)
  span.addEventListener('click', function () {
    li.classList.toggle('done');
  });

  // delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.className = 'del-btn';

  // click on delete = remove element (removeChild)
  delBtn.addEventListener('click', function () {
    taskList.removeChild(li);
    updateCount();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = ''; // clear input
  updateCount();
}

// click event on button
addBtn.addEventListener('click', addTask);

// keydown event — press Enter to add
taskInput.addEventListener('keydown',  (e) => {
  if (e.key === 'Enter') addTask();
});