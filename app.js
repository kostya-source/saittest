const form = document.getElementById('key');
const taskInput = document.getElementById('task-input');
const stats = document.getElementById('stats');
const list = document.getElementById('list');
const add = document.getElementById('add');
const listLevel = document.getElementById('list-level')
const listWork = document.getElementById('list-work')

let count = 0
let doneCount = 0;


function addTask() {
    const text = taskInput.value.trim();
    if (text === '') {
      taskInput.setCustomValidity('Поле не заполнено! Введите задачу.')
      taskInput.reportValidity();
      return;
    }
    taskInput.setCustomValidity('');

    const li = document.createElement('li');
    let colorClass = 'low';
    if (listLevel.value === 'Средний') colorClass = 'medium';
    if (listLevel.value === 'Высокий') colorClass = 'high';
    li.innerHTML = `
      <span class="task-text">${text}</span>
      <div class="task-tags">
        <span class="tag-work">${listWork.value}</span>
        <span class="${colorClass}">${listLevel.value}</span>
      </div>
    `;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.className = 'delete';

    li.prepend(checkbox);
    li.append(deleteBtn);
    list.append(li);
    saveTasks();
    count++;
    stats.textContent = `Всего: ${count} | Сделано: ${doneCount}`;
    taskInput.value = '';
    taskInput.focus();
  }

add.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTask();
  }
});


//код для загрузки на гит хаб ↓↓↓↓↓ Сохранение и загрузка задач в память браузера (писал ии)
function saveTasks() {
  document.querySelectorAll('.task-checkbox').forEach(cb => {
    if (cb.checked) cb.setAttribute('checked', 'checked');
    else cb.removeAttribute('checked');
  });
  localStorage.setItem('my_tasks', list.innerHTML);
}


const saved = localStorage.getItem('my_tasks');
if (saved) {
  list.innerHTML = saved;
  count = list.querySelectorAll('li').length;
  doneCount = list.querySelectorAll('.task-checkbox:checked').length;
  stats.textContent = `Всего: ${count} | Сделано: ${doneCount}`;
}

list.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;

  if (e.target.classList.contains('delete')) {
    if (li.classList.contains('completed')) doneCount--;
    li.remove();
    count--;
    stats.textContent = `Всего: ${count} | Сделано: ${doneCount}`;
    saveTasks();
  }

  if (e.target.classList.contains('task-checkbox')) {
    li.classList.toggle('completed', e.target.checked);
    doneCount = list.querySelectorAll('.task-checkbox:checked').length;
    stats.textContent = `Всего: ${count} | Сделано: ${doneCount}`;
    saveTasks();
  }
});





