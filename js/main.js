const form = document.querySelector('#form');
const input = document.querySelector('.input');
const list = document.querySelector('.list');

let tasks = [];

if(localStorage.getItem('tasks')) {
    tasks = JSON.parse(localStorage.getItem('tasks'));
    
    tasks.forEach(function (task) {
        renderTask(task);
    });
}

form.addEventListener('submit', addTask);
list.addEventListener('click', deleteTask);
list.addEventListener('click', doneTask);

function addTask(e) {
    e.preventDefault();
    const inputValue = input.value;

    const newTask = {
        id: Date.now(),
        text: inputValue,
        done: false
    }

    tasks.push(newTask); // добавление новой задачи в массив

    saveToLocalStorage();

    renderTask(newTask);

    input.value = '';
    input.focus();

}

function deleteTask(e) {
    if(e.target.dataset.action === 'delete') {
        const parentNode = e.target.closest('.item'); 

        const id = Number(parentNode.id);

        // удаляем задачу через фильтрацию массива
        tasks = tasks.filter((task) => task.id !== id);

        saveToLocalStorage();

        parentNode.remove();  
    };

}

function doneTask(e) {
    if(e.target.dataset.action === 'done') {
        const parentNode = e.target.closest('.item');  

        const id = Number(parentNode.id);

        const task = tasks.find(function(task) {
            return task.id === id;
        })

        task.done = !task.done;

        saveToLocalStorage();

        const taskTitle = parentNode.querySelector('.task-title');
        taskTitle.classList.toggle('task-title--done');
    }
}

function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTask(task) {
    // формируем css клас
    const cssClass = task.done ? "task-title task-title--done" : "task-title";
    
    const itemHTML = `<li id="${task.id}" class="item">
                <span class="${cssClass}">${task.text}</span>
                <div class="icons">
                    <button class="btn-2" data-action="done">
                        <img class="icon" src="./img/icon-checkmark.png" alt="done">
                    </button>
                    <button class="btn-2" data-action="delete">
                        <img class="icon" src="./img/icon-close.png" alt="delete">
                    </button>
                </div>
            </li>`

    list.insertAdjacentHTML('beforeend', itemHTML);
}