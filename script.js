const taskInput = document.getElementById('taskInput');
const priorityInput = document.getElementById('priorityInput');
const filterInput = document.getElementById('filterInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = [];

function getFilteredTasks() {
  const filter = filterInput.value;
  if (filter === 'All') return tasks;
  return tasks.filter(task => task.priority === filter);
}

function renderTasks() {
  taskList.innerHTML = '';
  const visibleTasks = getFilteredTasks();

  visibleTasks.forEach((task, index) => {
    const li = document.createElement('li');

    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;

    const tag = document.createElement('span');
    tag.textContent = task.priority;
    tag.className = 'priority-tag priority-' + task.priority;
    textSpan.appendChild(tag);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Hapus';
    delBtn.className = 'delete-btn';
    delBtn.addEventListener('click', () => {
      // BUG: index di sini adalah index dari visibleTasks (hasil filter),
      // tapi dipakai langsung untuk splice ke array "tasks" yang penuh.
      // Kalau filter aktif, ini akan menghapus task yang salah.
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(textSpan);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

addBtn.addEventListener('click', () => {
  const value = taskInput.value.trim();
  if (value === '') return;
  tasks.push({ text: value, priority: priorityInput.value });
  taskInput.value = '';
  renderTasks();
});

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addBtn.click();
});

filterInput.addEventListener('change', renderTasks);
