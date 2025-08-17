document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const totalTasksSpan = document.getElementById('totalTasks');
    const completedTasksSpan = document.getElementById('completedTasks');

    // Task array to store all tasks
    let tasks = [];

    // Load tasks from localStorage if available
    if (localStorage.getItem('tasks')) {
        tasks = JSON.parse(localStorage.getItem('tasks'));
        renderTasks();
    }

    // Add task function
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        // Add to array using push()
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = '';
        taskInput.focus();
    }

    // Render all tasks
    function renderTasks() {
        taskList.innerHTML = '';
        let completedCount = 0;

        // Loop through tasks using forEach()
        tasks.forEach(task => {
            if (task.completed) completedCount++;

            const taskItem = document.createElement('li');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.dataset.id = task.id;

            taskItem.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''} class="complete-checkbox">
                <span class="task-text">${task.text}</span>
                <div class="task-actions">
                    <button class="task-btn complete-btn">${task.completed ? 'Undo' : 'Complete'}</button>
                    <button class="task-btn delete-btn">Delete</button>
                </div>
            `;

            taskList.appendChild(taskItem);
        });

        // Update stats
        totalTasksSpan.textContent = tasks.length;
        completedTasksSpan.textContent = completedCount;
    }

    // Toggle task completion
    function toggleTaskCompletion(taskId) {
        // Find task by id and toggle completed status
        tasks = tasks.map(task => {
            if (task.id === taskId) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        saveTasks();
        renderTasks();
    }

    // Delete task
    function deleteTask(taskId) {
        // Filter out the task to delete
        tasks = tasks.filter(task => task.id !== taskId);
        saveTasks();
        renderTasks();
    }

    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Event listeners
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addTask();
    });

    taskList.addEventListener('click', function(e) {
        const taskItem = e.target.closest('.task-item');
        if (!taskItem) return;

        const taskId = parseInt(taskItem.dataset.id);

        if (e.target.classList.contains('complete-btn') || e.target.classList.contains('complete-checkbox')) {
            toggleTaskCompletion(taskId);
        } else if (e.target.classList.contains('delete-btn')) {
            deleteTask(taskId);
        }
    });
});