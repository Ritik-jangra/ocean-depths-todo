// ==== Floating bubbles ====
const bubblesContainer=document.getElementById('bubbles');
for(let i=0;i<50;i++){
  const bubble=document.createElement('div');
  bubble.classList.add('bubble');
  const size=Math.random()*15+5;
  bubble.style.width=size+'px';
  bubble.style.height=size+'px';
  bubble.style.left=Math.random()*100+'%';
  bubble.style.animationDuration=(Math.random()*10+5)+'s';
  bubble.style.opacity=Math.random()*0.5+0.3;
  bubblesContainer.appendChild(bubble);
}

// ==== Tasks ====
const taskInput=document.getElementById('taskInput');
const addTaskBtn=document.getElementById('addTaskBtn');
const taskList=document.getElementById('taskList');
const prioritySelect=document.getElementById('prioritySelect');
const dueDateInput=document.getElementById('dueDate');
const searchInput=document.getElementById('searchInput');

let tasks=JSON.parse(localStorage.getItem('tasks'))||[];

function saveTasks(){localStorage.setItem('tasks',JSON.stringify(tasks));}

function renderTasks(filter=''){
  taskList.innerHTML='';
  tasks.forEach((task,index)=>{
    if(task.text.toLowerCase().includes(filter.toLowerCase())){
      const li=document.createElement('li');
      li.innerHTML=`${task.text} <span class="priority">[${task.priority}]</span> ${task.dueDate? `Due: ${task.dueDate}` : ''}`;
      if(task.completed) li.classList.add('completed');
      li.addEventListener('click',()=>{
        tasks[index].completed=!tasks[index].completed;
        saveTasks();renderTasks(searchInput.value);updateProgress();checkAchievements();
      });
      const delBtn=document.createElement('button');
      delBtn.textContent='×';
      delBtn.onclick=(e)=>{e.stopPropagation();tasks.splice(index,1);saveTasks();renderTasks(searchInput.value);updateProgress();checkAchievements();}
      li.appendChild(delBtn);
      taskList.appendChild(li);
    }
  });
  updateProgress();
}

// Add Task
addTaskBtn.onclick=()=>{
  const text=taskInput.value.trim();
  if(text){tasks.push({text,priority:prioritySelect.value,dueDate:dueDateInput.value,completed:false});
    taskInput.value=''; dueDateInput.value=''; saveTasks(); renderTasks(searchInput.value); checkAchievements();}
}

// ==== Notes ====
const noteInput=document.getElementById('noteInput');
const addNoteBtn=document.getElementById('addNoteBtn');
const notesContainer=document.getElementById('notesContainer');
const noteColor=document.getElementById('noteColor');

let notes=JSON.parse(localStorage.getItem('notes'))||[];

function saveNotes(){localStorage.setItem('notes',JSON.stringify(notes));}

function renderNotes(filter=''){
  notesContainer.innerHTML='';
  notes.forEach((note,index)=>{
    if(note.text.toLowerCase().includes(filter.toLowerCase())){
      const div=document.createElement('div');
      div.className='note';
      div.style.background=note.color;
      div.textContent=note.text;
      const delBtn=document.createElement('button');
      delBtn.textContent='×';
      delBtn.onclick=()=>{notes.splice(index,1);saveNotes();renderNotes(searchInput.value);}
      div.appendChild(delBtn);
      notesContainer.appendChild(div);
    }
  });
}

// Add Note
addNoteBtn.onclick=()=>{
  const text=noteInput.value.trim();
  if(text){notes.push({text,color:noteColor.value}); noteInput.value=''; saveNotes(); renderNotes(searchInput.value);}
}

// ==== Progress Tracker ====
const progressCircle=document.getElementById('progressCircle');
const progressText=document.getElementById('progressText');

function updateProgress(){
  const total=tasks.length||1;
  const completed=tasks.filter(t=>t.completed).length;
  const percent=Math.round((completed/total)*100);
  progressCircle.style.background=`conic-gradient(#33ccff ${percent*3.6}deg,#001f3f10 0deg)`;
  progressText.textContent=`${percent}%`;
}

// ==== Achievements ====
const achievementsContainer=document.getElementById('achievementsContainer');
function checkAchievements(){
  achievementsContainer.innerHTML='';
  const completed=tasks.filter(t=>t.completed).length;
  const total=tasks.length;
  if(completed>=1) achievementsContainer.innerHTML+='<div class="achievement">First Task Completed 🌊</div>';
  if(total>=5) achievementsContainer.innerHTML+='<div class="achievement">5 Tasks Added 🐚</div>';
  if(completed===total && total>0) achievementsContainer.innerHTML+='<div class="achievement">All Tasks Completed 🐠</div>';
}

// ==== Search ====
searchInput.addEventListener('input',(e)=>{const filter=e.target.value; renderTasks(filter); renderNotes(filter);})

// ==== Initial Render ====
renderTasks(); renderNotes(); updateProgress(); checkAchievements();

