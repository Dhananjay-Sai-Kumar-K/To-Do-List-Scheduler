const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const select = document.getElementById('priority-select');
const deadlineInput = document.getElementById('deadline');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const themeToggle = document.getElementById('theme-toggle');

// Use relative URL for local development or configure properly
const apiUrl = 'http://localhost:4000/tasks';

// -------------------- LOAD TASKS --------------------
async function loadTasks() {
  try {
    const res = await fetch(apiUrl);
    const tasks = await res.json();

    list.innerHTML = ''; // basic clear
    tasks.forEach(task => addTaskToDOM(task));
    updateProgress(tasks);
  } catch (err) {
    console.error("Failed to load tasks", err);
  }
}

// -------------------- ADD NEW TASK --------------------
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  const priority = select.value;
  const deadline = deadlineInput.value || null;

  if (!text) return;

  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, priority, deadline, completed: false })
    });

    if (!res.ok) throw new Error('Failed to add task');

    const newTask = await res.json();
    addTaskToDOM(newTask);

    // Reset Form
    input.value = '';
    deadlineInput.value = '';
    select.value = 'normal';

    // Update progress (need to refetch or pass modified list, simpler to refetch for accuracy)
    updateProgress();
  } catch (err) {
    console.error(err);
    alert('Error adding task');
  }
});

// -------------------- RENDER TASK CARD --------------------
function addTaskToDOM(task) {
  const card = document.createElement('div');
  card.className = `task-card ${task.completed ? 'completed' : ''}`;
  card.dataset.id = task._id;
  card.dataset.priority = task.priority || 'normal';

  // Format Deadline
  let deadlineHtml = '';
  if (task.deadline) {
    const date = new Date(task.deadline);
    const dateStr = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const timeStr = date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    deadlineHtml = `
      <div class="badge" style="display: flex; align-items: center; gap: 4px;">
        <span class="material-symbols-rounded" style="font-size: 14px;">event</span>
        ${dateStr} • ${timeStr}
      </div>
    `;
  }

  card.innerHTML = `
    <div class="task-header">
      <span class="task-text">${escapeHtml(task.text)}</span>
      <div class="task-actions">
        <button class="action-btn check" title="Toggle Complete">
          <span class="material-symbols-rounded">
            ${task.completed ? 'check_circle' : 'radio_button_unchecked'}
          </span>
        </button>
        <button class="action-btn delete" title="Delete">
          <span class="material-symbols-rounded">delete</span>
        </button>
      </div>
    </div>
    
    <div class="task-meta">
      <div class="task-badges">
        <span class="badge" style="--badge-bg: var(--md-sys-color-surface-variant);">${task.priority || 'normal'}</span>
        ${deadlineHtml}
      </div>
    </div>
  `;

  // --- Event Listeners ---

  // Toggle Complete
  const checkBtn = card.querySelector('.check');
  checkBtn.addEventListener('click', async () => {
    const newStatus = !card.classList.contains('completed');

    try {
      const res = await fetch(`${apiUrl}/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: newStatus })
      });

      if (res.ok) {
        card.classList.toggle('completed');
        // Update icon
        checkBtn.querySelector('span').innerText = newStatus ? 'check_circle' : 'radio_button_unchecked';
        updateProgress();
      }
    } catch (err) {
      console.error(err);
    }
  });

  // Delete Task
  const deleteBtn = card.querySelector('.delete');
  deleteBtn.addEventListener('click', async () => {
    if (!confirm('Delete this task?')) return;

    try {
      const res = await fetch(`${apiUrl}/${task._id}`, { method: 'DELETE' });
      if (res.ok) {
        card.classList.add('removing');
        card.addEventListener('animationend', () => {
          card.remove();
          updateProgress();
        });
      }
    } catch (err) {
      console.error(err);
    }
  });

  // Prepend to list (newest first usually, but server sorts by date so we can correct order)
  // Backend sorts by createdAt desc, so we can just append if we trust order,
  // OR prepend if we want newest at top visually regardless of load order.
  // Actually loadTasks does forEach, so simple append. New tasks should prepend.
  if (list.children.length > 0 && document.activeElement === input) {
    // If adding new task (input is focused), prepend
    list.prepend(card);
  } else {
    list.appendChild(card);
  }
}

// -------------------- UTILS --------------------
async function updateProgress() {
  // Fetch fresh to be accurate
  const res = await fetch(apiUrl);
  const tasks = await res.json();

  if (tasks.length === 0) {
    progressBar.style.width = '0%';
    progressText.innerText = '0%';
    return;
  }

  const completedCount = tasks.filter(t => t.completed).length;
  const percent = Math.round((completedCount / tasks.length) * 100);

  progressBar.style.width = `${percent}%`;
  progressText.innerText = `${percent}%`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// -------------------- THEME --------------------
themeToggle.addEventListener('click', () => {
  const current = document.body.dataset.theme;
  const icon = themeToggle.querySelector('span');

  if (current === 'dark') {
    document.body.dataset.theme = 'light';
    icon.innerText = 'light_mode';
  } else {
    document.body.dataset.theme = 'dark';
    icon.innerText = 'dark_mode';
  }
});

// -------------------- INIT --------------------
loadTasks();
