const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function renderEmptyMessage() {
  const existing = taskList.querySelector('.empty-msg');
  if (taskList.children.length === 0 && !existing) {
    const msg = document.createElement('li');
    msg.className = 'empty-msg';
    msg.textContent = 'Chưa có công việc nào. Hãy thêm việc cần làm!';
    taskList.appendChild(msg);
  }
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  // Xóa thông báo trống nếu có
  const emptyMsg = taskList.querySelector('.empty-msg');
  if (emptyMsg) emptyMsg.remove();

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✕';
  deleteBtn.title = 'Xóa công việc';
  deleteBtn.addEventListener('click', () => {
    li.remove();
    renderEmptyMessage();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = '';
  taskInput.focus();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

renderEmptyMessage();