const months = ['января','февраля',
    'марта','апреля','мая',
    'июня','июля','агуста',
    'сентября','октября','ноября','декабря'];

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
let opened = 1;
function updateClock(){

    let now = new Date();

        let h = now.getHours().toString().padStart(2, '0');
        let m = now.getMinutes().toString().padStart(2, '0');
        
   document.querySelector(".current_time .HH").textContent = h;
   document.querySelector(".current_time .MM").textContent = m;


   document.querySelector(".current_time .Blink").classList.toggle("hidden");
   let dateStr = weekdays[now.getDay()  - 1] + " , " + now.getDate() + " " + months[now.getMonth()];
   document.querySelector(".date").textContent = dateStr;

};
updateClock(); 
setInterval(updateClock, 500);

//Отправка формы
document.getElementById('taskForm').addEventListener('submit', function(i){
    if(opened == 1){
    closeTaskCreationTool();
    };
    i.preventDefault();

    let taskName = document.getElementById('taskName').value;
    let taskDate = document.getElementById('taskDate').value;
    let taskTime = document.getElementById('taskTime').value;
    
    if (!taskName) return;

    createTask(taskName, taskDate, taskTime);

    document.getElementById('taskName').value= '';
    document.getElementById('taskDate').value= '';
    document.getElementById('taskTime').value= '';


});

function createTask(name, date, time) {
    let task = document.createElement('div');
    task.className = 'task';

    task.innerHTML = `
        <!-- Чекбокс -->
        <div class="checkbox" data-checked="false"></div>
        <!-- Контент -->
        <div class="content">
            <!-- Заголовок -->
            <h2 class="task__name">${name}</h2>
            <!-- Состояние -->
            <span class="condition inprocess">${date} ${time}</span>
        </div>
        <!-- Кнопка "Отложить" -->
        <div class="delay">
            <img src="" alt="" class="delay__arrow">
        </div>
    `;


    let checkBox = task.querySelector('.checkbox');

    checkBox.addEventListener('click', ()=>{
    let checked = checkBox.getAttribute('data-checked');

    checkBox.setAttribute('data-checked', 'true');
    checkBox.textContent = "✓"; // Дома сделать по другому
    //task.classList.add('done');
    setTimeout(()=>{task.remove();}, 1000);
    console.log("1");

    });
    document.querySelector(".task_list").appendChild(task);
};

let taskSection = document.querySelector(".new_task");
function openTaskCreationTool() {
    taskSection.style.display = "block";
    opened = 1;
};
function closeTaskCreationTool (){
    taskSection.style.display = "none";
    opened = 0;

}
