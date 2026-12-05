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
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed', checkbox.checked);
        if (checkbox.checked) {
            doneCount++;
        } else {
            doneCount--;
        }
        stats.textContent = `Всего: ${count} | Сделано: ${doneCount}`;
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.className = 'delete';
    deleteBtn.addEventListener('click', () => {
        if (li.classList.contains('completed')) {
            doneCount--;
        }
        li.remove();
        count--;
        stats.textContent = `Всего: ${count} | Сделано: ${doneCount}`;
    });
    li.prepend(checkbox);
    li.append(deleteBtn);
    list.append(li);
    count++;
    stats.textContent = `Всего: ${count} | Сделано: ${doneCount}`;
    taskInput.value = '';
    taskInput.focus();
  }

add.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});





