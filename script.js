const btn = document.getElementById('btn');  // Получаем объект кнопки
const formInput = document.getElementById('input-task'); // Получаем объект поля ввода
const listOfTasks = document.getElementById('tasks-list'); // Получаем объект список 

btn.addEventListener('click', () => { // Вешаем обработчик на клик мыши

    if(formInput.value !== '') { // Проверка на пустой ввод
        const newElement = document.createElement('li');
        const span = document.createElement('span');

        newElement.innerText = formInput.value;
        span.innerText = 'x'
        newElement.append(span);
        listOfTasks.append(newElement);

        formInput.value = "";
        saveData();

    } else {alert('Введите что-то путное ебана')};
}
);

listOfTasks.addEventListener('click', (e) => {
    if(e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }

    else if(e.target.tagName === "LI") {
        if (e.target.classList.contains("checked")) {
            e.target.classList.remove("checked");
            saveData();
        } else {
        e.target.classList.add("checked");
        saveData(); 
        }
    }
}   
);

function saveData() {
    localStorage.setItem("data", listOfTasks.innerHTML);
};

function showData() {
    listOfTasks.innerHTML = localStorage.getItem("data");
};

showData();
