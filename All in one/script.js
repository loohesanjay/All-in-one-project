// Chat Application
let messages = JSON.parse(localStorage.getItem('messages')) || [];
const chatMessages = document.getElementById('chatMessages');
function renderMessages() {
  chatMessages.innerHTML = messages.map(m => `<p>[${m.time}] ${m.text}</p>`).join('');
}
renderMessages();
document.getElementById('sendBtn').onclick = () => {
  let msg = document.getElementById('chatInput').value;
  if (msg.trim()) {
    let time = new Date().toLocaleTimeString();
    messages.push({ text: msg, time });
    localStorage.setItem('messages', JSON.stringify(messages));
    renderMessages();
    document.getElementById('chatInput').value = '';
  }
};

// Drag & Drop File Uploader
const dropArea = document.getElementById('dropArea');
dropArea.addEventListener('dragover', e => e.preventDefault());
dropArea.addEventListener('drop', e => {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  if (file) {
    document.getElementById('filePreview').innerText =
      `${file.name} - ${(file.size / 1024).toFixed(1)} KB`;
  }
});

// Music Player
let songs = ['Song1', 'Song2', 'Song3'];
let index = 0;
const songTitle = document.getElementById('songTitle');
songTitle.textContent = songs[index];
document.getElementById('play').onclick = () => songTitle.textContent = `Playing: ${songs[index]}`;
document.getElementById('pause').onclick = () => songTitle.textContent = `Paused: ${songs[index]}`;
document.getElementById('next').onclick = () => { index = (index + 1) % songs.length; songTitle.textContent = songs[index]; };
document.getElementById('prev').onclick = () => { index = (index - 1 + songs.length) % songs.length; songTitle.textContent = songs[index]; };

// Image Slider
let imgs = ['https://via.placeholder.com/300', 'https://via.placeholder.com/301', 'https://via.placeholder.com/302'];
let i = 0;
const slide = document.getElementById('slideImage');
document.getElementById('nextImg').onclick = () => { i = (i + 1) % imgs.length; slide.src = imgs[i]; };
document.getElementById('prevImg').onclick = () => { i = (i - 1 + imgs.length) % imgs.length; slide.src = imgs[i]; };
setInterval(() => { i = (i + 1) % imgs.length; slide.src = imgs[i]; }, 3000);

// Loan EMI Calculator
document.getElementById('calcEMI').onclick = () => {
  let p = +loanAmount.value, r = +interestRate.value / 12 / 100, n = +loanYears.value * 12;
  let emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  emiResult.innerText = `Monthly EMI: ₹${emi.toFixed(2)} | Total: ₹${(emi * n).toFixed(2)}`;
};

// Dark Mode
let mode = localStorage.getItem('mode') || 'light';
if (mode === 'dark') document.body.classList.add('dark');
toggleDark.onclick = () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('mode', document.body.classList.contains('dark') ? 'dark' : 'light');
};

// Student Management
let students = JSON.parse(localStorage.getItem('students')) || [];
const table = document.getElementById('studentTable');
function renderStudents() {
  table.innerHTML = '<tr><th>Name</th><th>Age</th><th>Class</th><th>Grade</th><th>Action</th></tr>' +
    students.map((s, i) => `<tr><td>${s.name}</td><td>${s.age}</td><td>${s.class}</td><td>${s.grade}</td><td><button onclick="delStudent(${i})">Delete</button></td></tr>`).join('');
}
renderStudents();
addStudent.onclick = () => {
  students.push({ name: studentName.value, age: studentAge.value, class: studentClass.value, grade: studentGrade.value });
  localStorage.setItem('students', JSON.stringify(students));
  renderStudents();
};
function delStudent(i) { students.splice(i, 1); localStorage.setItem('students', JSON.stringify(students)); renderStudents(); }
searchStudent.oninput = e => {
  let val = e.target.value.toLowerCase();
  table.innerHTML = '<tr><th>Name</th><th>Age</th><th>Class</th><th>Grade</th><th>Action</th></tr>' +
    students.filter(s => s.name.toLowerCase().includes(val)).map((s, i) =>
      `<tr><td>${s.name}</td><td>${s.age}</td><td>${s.class}</td><td>${s.grade}</td><td><button onclick="delStudent(${i})">Delete</button></td></tr>`).join('');
};

// Task Manager
let tasks = [];
function renderTasks() {
  taskList.innerHTML = tasks.map((t, i) =>
    `<div>${t.name} | ${t.category} | ${t.date} | ${t.done ? '✅' : '❌'}
    <button onclick="toggleTask(${i})">Done</button>
    <button onclick="delTask(${i})">Del</button></div>`).join('');
}
addTask.onclick = () => { tasks.push({ name: taskName.value, category: taskCategory.value, date: taskDate.value, done: false }); renderTasks(); };
function toggleTask(i) { tasks[i].done = !tasks[i].done; renderTasks(); }
function delTask(i) { tasks.splice(i, 1); renderTasks(); }

// Bookstore
let books = [];
function renderBooks() {
  bookList.innerHTML = books.map(b => `<p>${b.title} by ${b.author} - ₹${b.price} (${b.category})</p>`).join('');
}
addBook.onclick = () => { books.push({ title: bookTitle.value, author: bookAuthor.value, price: bookPrice.value, category: bookCategory.value }); renderBooks(); };
searchBook.oninput = e => {
  let val = e.target.value.toLowerCase();
  bookList.innerHTML = books.filter(b => b.title.toLowerCase().includes(val) || b.author.toLowerCase().includes(val))
    .map(b => `<p>${b.title} by ${b.author}</p>`).join('');
};

// Attendance
let employees = [];
function renderEmp() { empList.innerHTML = employees.map(e => `<div>${e.name} | ${e.dept} | ${e.status}</div>`).join(''); }
addEmp.onclick = () => { employees.push({ name: empName.value, dept: empDept.value, status: empStatus.value }); renderEmp(); };
