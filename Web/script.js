// DOM selection
const addButton    = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList  = document.getElementById('taskList');
const countMessage  = document.getElementById('countMsg');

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
  const delButton = document.createElement('button');
  delButton.textContent = 'Delete';
  delButton.className = 'del-btn';

  // click on delete = remove element (removeChild)
  delButton.addEventListener('click', function () {
    taskList.removeChild(li);
    updateCount();
  });

  li.appendChild(span);
  li.appendChild(delButton);
  taskList.appendChild(li);

  taskInput.value = ''; // clear input
  updateCount();
}

// click event on button
addButton.addEventListener('click', addTask);

// keydown event — press Enter to add
// keydown event — press Enter to add
taskInput.addEventListener('keydown', (Event) => {
  if (Event.key === 'Enter') {
    addTask();
    alert(`Event added! Type: ${Event.type}`);
  }
});
