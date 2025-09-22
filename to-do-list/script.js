document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const taskList = document.getElementById('task-list');

    // Event listener for form submission
    todoForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevents page from reloading

        const taskText = todoInput.value.trim(); // Get text from input

        if (taskText !== "") {
            addTask(taskText);
            todoInput.value = ""; // Clear the input field
            todoInput.focus();
        }
    });

    function addTask(taskText) {
        // Create new list item
        const listItem = document.createElement('li');
        
        // Create span for the task text
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        listItem.appendChild(taskSpan);

        // Create delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-btn';
        listItem.appendChild(deleteButton);

        // Add the new list item to the task list
        taskList.appendChild(listItem);

        // Event listener to mark task as completed
        taskSpan.addEventListener('click', () => {
            listItem.classList.toggle('completed');
        });

        // Event listener for the delete button
        deleteButton.addEventListener('click', () => {
            taskList.removeChild(listItem);
        });
    }
});