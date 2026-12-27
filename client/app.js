const API_URL = '/api/tasks';

// DOM Elements
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');

const createTaskForm = document.getElementById('createTaskForm');
const newTaskTitleInput = document.getElementById('newTaskTitle');

const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');

const errorAlert = document.getElementById('errorAlert');
const errorStatus = document.getElementById('errorStatus');
const errorMessage = document.getElementById('errorMessage');
const closeErrorBtn = document.getElementById('closeErrorBtn');

const editTaskModalEl = document.getElementById('editTaskModal');
const editTaskModal = new bootstrap.Modal(editTaskModalEl);
const editTaskForm = document.getElementById('editTaskForm');
const editTaskIdInput = document.getElementById('editTaskId');
const editTaskTitleInput = document.getElementById('editTaskTitle');

let searchTimeout = null;

// --- Error Handling Helpers ---
function showError(message, statusCode = null) {
  errorStatus.textContent = statusCode ? `Error ${statusCode}:` : 'Error:';
  errorMessage.textContent = message || 'An unexpected error occurred.';
  errorAlert.classList.remove('d-none');
}

function hideError() {
  errorAlert.classList.add('d-none');
}

closeErrorBtn.addEventListener('click', hideError);

// Helper to parse JSON errors returned by the Express server
async function handleResponseError(response) {
  let msg = response.statusText || 'Request failed';
  try {
    const data = await response.json();
    if (data.message) msg = data.message;
    else if (data.error) msg = data.error;
  } catch {
    // Fallback to statusText if response body is not JSON
  }
  showError(msg, response.status);
}

// --- API Calls ---
async function fetchTasks(searchQuery = '') {
  try {
    hideError();
    const url = searchQuery.trim()
      ? `${API_URL}?search=${encodeURIComponent(searchQuery.trim())}`
      : API_URL;

    const response = await fetch(url);
    if (!response.ok) {
      await handleResponseError(response);
      return;
    }

    const tasks = await response.json();
    renderTasks(tasks);
  } catch (err) {
    showError('Could not connect to the server. Make sure it is running.');
  }
}

async function createTask(title) {
  try {
    hideError();
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });

    if (!response.ok) {
      await handleResponseError(response);
      return;
    }

    newTaskTitleInput.value = '';
    fetchTasks(searchInput.value);
  } catch (err) {
    showError('Failed to create task.');
  }
}

async function updateTask(id, payload) {
  try {
    hideError();
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      await handleResponseError(response);
      return false;
    }

    fetchTasks(searchInput.value);
    return true;
  } catch (err) {
    showError('Failed to update task.');
    return false;
  }
}

async function deleteTask(id) {
  try {
    hideError();
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      await handleResponseError(response);
      return;
    }

    fetchTasks(searchInput.value);
  } catch (err) {
    showError('Failed to delete task.');
  }
}

// --- Rendering ---
function renderTasks(tasks) {
  taskList.innerHTML = '';

  const count = tasks.length;
  taskCount.textContent = `${count} ${count === 1 ? 'task' : 'tasks'}`;

  if (count === 0) {
    emptyState.classList.remove('d-none');
    return;
  }
  emptyState.classList.add('d-none');

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex align-items-center justify-content-between py-3 task-item';

    // Left side: Checkbox + Title
    const leftDiv = document.createElement('div');
    leftDiv.className = 'd-flex align-items-center gap-3 flex-grow-1 me-3 overflow-hidden';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'form-check-input mt-0 flex-shrink-0';
    checkbox.checked = Boolean(task.completed);
    checkbox.setAttribute('aria-label', `Mark "${task.title}" as completed`);
    checkbox.addEventListener('change', () => {
      updateTask(task.id, { completed: checkbox.checked });
    });

    const titleSpan = document.createElement('span');
    titleSpan.className = `task-title text-truncate ${task.completed ? 'completed' : ''}`;
    titleSpan.textContent = task.title;

    leftDiv.append(checkbox, titleSpan);

    // Right side: Edit & Delete buttons
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'btn-group btn-group-sm flex-shrink-0';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-outline-secondary';
    editBtn.title = 'Edit task';
    editBtn.innerHTML = '<i class="bi bi-pencil"></i>';
    editBtn.addEventListener('click', () => {
      editTaskIdInput.value = task.id;
      editTaskTitleInput.value = task.title;
      editTaskModal.show();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-outline-danger';
    deleteBtn.title = 'Delete task';
    deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
    deleteBtn.addEventListener('click', () => {
      deleteTask(task.id);
    });

    actionsDiv.append(editBtn, deleteBtn);
    li.append(leftDiv, actionsDiv);
    taskList.appendChild(li);
  });
}

// --- Event Listeners ---
createTaskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  createTask(newTaskTitleInput.value.trim());
});

editTaskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = editTaskIdInput.value;
  const title = editTaskTitleInput.value.trim();

  const ok = await updateTask(id, { title });
  if (ok) {
    editTaskModal.hide();
  }
});

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    fetchTasks(searchInput.value);
  }, 250);
});

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  fetchTasks('');
});

// Initial load
fetchTasks();
