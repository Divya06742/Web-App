document.addEventListener('DOMContentLoaded', () => {
  const newTaskInput = document.getElementById('new-task-input');
  const taskTimeInput = document.getElementById('task-time-input');
  const addTaskBtn = document.getElementById('add-task-btn');
  const currentDateEl = document.getElementById('current-date');

  // Display current date
  updateCurrentDate();

  // Add task on button click
  addTaskBtn.addEventListener('click', addTask);

  // Add task on Enter key
  newTaskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  });

  function updateCurrentDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.textContent = today.toLocaleDateString('en-US', options);
  }

  function addTask() {
    const taskText = newTaskInput.value.trim();
    const taskTime = taskTimeInput.value;

    if (!taskText) {
      alert('Please enter a task');
      return;
    }

    // Create task element
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task-item';
    taskDiv.innerHTML = `
      <span class="task-time">${taskTime}</span>
      <span class="task-text">${taskText}</span>
      <button class="delete-btn">Delete</button>
    `;

    // Add delete functionality
    taskDiv.querySelector('.delete-btn').addEventListener('click', () => {
      taskDiv.remove();
    });

    // Append to tasks container
    const tasksContainer = document.querySelector('section');
    tasksContainer.appendChild(taskDiv);

    // Clear inputs
    newTaskInput.value = '';
    taskTimeInput.value = '12:00';
  }
});