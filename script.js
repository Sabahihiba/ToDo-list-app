// Wait until DOM is ready
document.addEventListener('DOMContentLoaded', function () {
  // Element references
  const addBtn = document.getElementById('addBtn');
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');

  // Add task on button click
  addBtn.addEventListener('click', addTask);

  // Add task when user presses Enter inside the input
  taskInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault(); // prevent any default behavior
      addTask();
    }
  });

  // Use event delegation for clicks inside the task list (handles future items)
  taskList.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    if (!btn) return;

    const li = btn.closest('li.task-item');
    if (!li) return;

    // Toggle done
    if (btn.classList.contains('done-btn')) {
      const textEl = li.querySelector('.task-text');
      textEl.classList.toggle('task-done');
      return;
    }

    // Delete
    if (btn.classList.contains('delete-btn')) {
      li.remove();
      return;
    }
  });

  // Main function to add a task
  function addTask() {
    const text = taskInput.value.trim();
    if (text === '') {
      // optional: brief visual feedback
      taskInput.focus();
      return;
    }

    // Build list item
    const li = document.createElement('li');
    li.className = 'task-item';

    // Task text element
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;

    // Actions container
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Done button
    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'done-btn';
    doneBtn.title = 'Mark as done';
    doneBtn.textContent = '✔'; // simple icon

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'delete-btn';
    delBtn.title = 'Delete task';
    delBtn.textContent = '✖';

    // Append buttons to actions, and all to li
    actions.appendChild(doneBtn);
    actions.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(actions);

    // Add to list and clear input
    taskList.appendChild(li);
    taskInput.value = '';
    taskInput.focus();
  }
});
