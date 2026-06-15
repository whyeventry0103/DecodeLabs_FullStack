/**
 * Smart Task Management Dashboard - Application Logic
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let state = {
        tasks: JSON.parse(localStorage.getItem('tasks')) || [],
        filter: 'all',
        searchQuery: '',
        editingId: null
    };

    // --- DOM Elements ---
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.getElementById('search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const toast = document.getElementById('toast');
    const ariaAnnouncer = document.getElementById('aria-announcer');

    // Stats Elements
    const totalCountEl = document.getElementById('total-count');
    const completedCountEl = document.getElementById('completed-count');
    const pendingCountEl = document.getElementById('pending-count');
    const completionPercentageEl = document.getElementById('completion-percentage');

    let toastTimer = null;

    // --- Core Functions ---

    /**
     * Save state to localStorage
     */
    const saveToLocalStorage = () => {
        localStorage.setItem('tasks', JSON.stringify(state.tasks));
    };

    /**
     * Update Statistics Dashboard
     */
    const updateStats = () => {
        const total = state.tasks.length;
        const completed = state.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

        totalCountEl.textContent = total;
        completedCountEl.textContent = completed;
        pendingCountEl.textContent = pending;
        completionPercentageEl.textContent = `${percentage}%`;
    };

    /**
     * Show Toast Notification
     * @param {string} message - Text to display
     * @param {number} duration - Visible time in milliseconds
     */
    const showToast = (message, duration = 3000) => {
        toast.textContent = message;
        toast.classList.add('show');

        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    };

    /**
     * Announce to Screen Readers
     */
    const announce = (message) => {
        ariaAnnouncer.textContent = message;
    };

    /**
     * Escape HTML to prevent XSS
     */
    const escapeHTML = (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    };

    /**
     * Format an ISO timestamp into a short, readable date
     */
    const formatDate = (iso) => {
        if (!iso) return '';
        const date = new Date(iso);
        if (isNaN(date.getTime())) return '';
        return date.toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    /**
     * Build the markup for a single task item
     */
    const renderTaskItem = (task) => {
        const isEditing = state.editingId === task.id;

        if (isEditing) {
            return `
                <li class="task-item editing" data-id="${task.id}">
                    <div class="task-edit-container">
                        <input type="text" class="edit-input" aria-label="Edit task description" maxlength="200">
                    </div>
                    <div class="task-actions">
                        <button class="btn-icon btn-save" aria-label="Save changes">Save</button>
                        <button class="btn-icon btn-cancel" aria-label="Cancel editing">Cancel</button>
                    </div>
                </li>
            `;
        }

        return `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-checkbox-container">
                    <input type="checkbox"
                           id="task-check-${task.id}"
                           ${task.completed ? 'checked' : ''}
                           aria-label="Mark ${escapeHTML(task.text)} as ${task.completed ? 'incomplete' : 'complete'}">
                    <div class="task-info">
                        <label for="task-check-${task.id}" class="task-text">${escapeHTML(task.text)}</label>
                        <span class="task-date">${formatDate(task.createdAt)}</span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn-icon btn-edit" aria-label="Edit task">✎</button>
                    <button class="btn-icon btn-delete" aria-label="Delete task">🗑</button>
                </div>
            </li>
        `;
    };

    /**
     * Render the Task List
     */
    const renderTasks = () => {
        // Filter tasks
        let filteredTasks = state.tasks;

        if (state.filter === 'active') {
            filteredTasks = filteredTasks.filter(t => !t.completed);
        } else if (state.filter === 'completed') {
            filteredTasks = filteredTasks.filter(t => t.completed);
        }

        // Search tasks
        if (state.searchQuery) {
            const query = state.searchQuery.toLowerCase();
            filteredTasks = filteredTasks.filter(t => t.text.toLowerCase().includes(query));
        }

        // Update Empty State
        if (filteredTasks.length === 0) {
            taskList.innerHTML = '';
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            taskList.innerHTML = filteredTasks.map(renderTaskItem).join('');
        }

        // If an item is being edited, populate and focus its input
        if (state.editingId) {
            const editInput = taskList.querySelector('.edit-input');
            const task = state.tasks.find(t => t.id === state.editingId);
            if (editInput && task) {
                editInput.value = task.text;
                editInput.focus();
                editInput.select();
            }
        }

        updateStats();
    };

    /**
     * Commit an inline edit for the currently edited task
     */
    const commitEdit = () => {
        const editInput = taskList.querySelector('.edit-input');
        if (!editInput) return;

        const newText = editInput.value.trim();
        const task = state.tasks.find(t => t.id === state.editingId);

        if (!newText) {
            showToast('Task cannot be empty');
            editInput.focus();
            return;
        }

        if (task) {
            task.text = newText;
            saveToLocalStorage();
            announce(`Task updated to: ${newText}`);
            showToast('Task updated');
        }

        state.editingId = null;
        renderTasks();
    };

    const cancelEdit = () => {
        state.editingId = null;
        renderTasks();
    };

    // --- Event Handlers ---

    /**
     * Handle Add Task
     */
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();

        if (text) {
            const newTask = {
                id: Date.now().toString(),
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };

            state.tasks.unshift(newTask);
            saveToLocalStorage();
            taskInput.value = '';
            renderTasks();
            showToast('Task added successfully!');
            announce(`Task added: ${text}`);
        }
    });

    /**
     * Handle Task Interactions (Delegation)
     */
    taskList.addEventListener('click', (e) => {
        const taskItem = e.target.closest('.task-item');
        if (!taskItem) return;

        const id = taskItem.dataset.id;
        const taskIndex = state.tasks.findIndex(t => t.id === id);
        if (taskIndex === -1) return;

        // Save inline edit
        if (e.target.classList.contains('btn-save')) {
            commitEdit();
            return;
        }

        // Cancel inline edit
        if (e.target.classList.contains('btn-cancel')) {
            cancelEdit();
            return;
        }

        // Toggle Complete
        if (e.target.type === 'checkbox') {
            state.tasks[taskIndex].completed = e.target.checked;
            saveToLocalStorage();
            renderTasks();
            const status = state.tasks[taskIndex].completed ? 'completed' : 'active';
            showToast(`Task marked as ${status}`);
            announce(`Task "${state.tasks[taskIndex].text}" marked as ${status}`);
            return;
        }

        // Delete Task
        if (e.target.classList.contains('btn-delete')) {
            const taskText = state.tasks[taskIndex].text;
            state.tasks.splice(taskIndex, 1);
            saveToLocalStorage();
            renderTasks();
            showToast('Task deleted');
            announce(`Task "${taskText}" deleted`);
            return;
        }

        // Enter Edit mode (inline)
        if (e.target.classList.contains('btn-edit')) {
            state.editingId = id;
            renderTasks();
        }
    });

    /**
     * Keyboard shortcuts within the inline edit input
     */
    taskList.addEventListener('keydown', (e) => {
        if (!e.target.classList.contains('edit-input')) return;

        if (e.key === 'Enter') {
            e.preventDefault();
            commitEdit();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            cancelEdit();
        }
    });

    /**
     * Handle Search
     */
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderTasks();
    });

    /**
     * Handle Filters
     */
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update UI
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            // Update State
            state.filter = btn.dataset.filter;
            renderTasks();
            announce(`Showing ${state.filter} tasks`);
        });
    });

    // --- Initial Render ---
    renderTasks();
});
