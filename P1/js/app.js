/**
 * Smart Task Management Dashboard - Application Logic
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let state = {
        tasks: JSON.parse(localStorage.getItem('tasks')) || [],
        filter: 'all',
        searchQuery: ''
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
     */
    const showToast = (message, duration = 3) => {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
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
            
            taskList.innerHTML = filteredTasks.map(task => `
                <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <div class="task-checkbox-container">
                        <input type="checkbox" 
                               id="task-check-${task.id}" 
                               ${task.completed ? 'checked' : ''} 
                               aria-label="Mark ${task.text} as ${task.completed ? 'incomplete' : 'complete'}">
                        <label for="task-check-${task.id}" class="task-text">${escapeHTML(task.text)}</label>
                    </div>
                    <div class="task-actions">
                        <button class="btn-icon btn-edit" aria-label="Edit task">✎</button>
                        <button class="btn-icon btn-delete" aria-label="Delete task">🗑</button>
                    </div>
                </li>
            `).join('');
        }

        updateStats();
    };

    /**
     * Escape HTML to prevent XSS
     */
    const escapeHTML = (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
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

        // Toggle Complete
        if (e.target.type === 'checkbox') {
            state.tasks[taskIndex].completed = e.target.checked;
            saveToLocalStorage();
            renderTasks();
            const status = state.tasks[taskIndex].completed ? 'completed' : 'active';
            showToast(`Task marked as ${status}`);
            announce(`Task "${state.tasks[taskIndex].text}" marked as ${status}`);
        }

        // Delete Task
        if (e.target.classList.contains('btn-delete')) {
            const taskText = state.tasks[taskIndex].text;
            state.tasks.splice(taskIndex, 1);
            saveToLocalStorage();
            renderTasks();
            showToast('Task deleted');
            announce(`Task "${taskText}" deleted`);
        }

        // Edit Task
        if (e.target.classList.contains('btn-edit')) {
            const currentText = state.tasks[taskIndex].text;
            const newText = prompt('Edit task:', currentText);
            
            if (newText !== null && newText.trim() !== '') {
                state.tasks[taskIndex].text = newText.trim();
                saveToLocalStorage();
                renderTasks();
                showToast('Task updated');
                announce(`Task updated to: ${newText}`);
            }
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
