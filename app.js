
const backend = "https://learning-dashboard-backend-f2zy.onrender.com";

async function checkBackend() {
  try {
    const res = await fetch(backend + "/api/ping");
    if (res.ok) {
      document.getElementById('status').innerText = 'Backend connected ✅';
      document.getElementById('content').style.display = 'block';
      loadStudents();
      loadStats();
    } else {
      throw new Error('ping failed');
    }
  } catch (e) {
    document.getElementById('status').innerText = 'Cannot connect to backend. Showing demo data (offline)';
    document.getElementById('content').style.display = 'block';
    populateDemo();
  }
}

async function loadStudents() {
  try {
    const res = await fetch(backend + "/api/students");
    const data = await res.json();
    const ul = document.getElementById('students');
    ul.innerHTML = '';
    data.forEach(s => {
      const li = document.createElement('li');
      li.innerText = s.name + " — " + s.progress + "%";
      ul.appendChild(li);
    });
  } catch (e) {
    console.error(e);
    populateDemo();
  }
}

async function loadStats() {
  try {
    const res = await fetch(backend + "/api/stats");
    const data = await res.json();
    document.getElementById('stats').innerText = 'Total students: ' + data.totalStudents + '\nAverage progress: ' + data.avgProgress + '%';
  } catch (e) {
    document.getElementById('stats').innerText = 'Demo: Total students: 5 — Average progress: 72%';
  }
}

function populateDemo() {
  const demoStudents = [
    {name: 'Aisha', progress: 80},
    {name: 'Balu', progress: 65},
    {name: 'Chitra', progress: 90},
    {name: 'Dinesh', progress: 60},
    {name: 'Eve', progress: 70}
  ];
  const ul = document.getElementById('students');
  ul.innerHTML = '';
  demoStudents.forEach(s => {
    const li = document.createElement('li');
    li.innerText = s.name + " — " + s.progress + "%";
    ul.appendChild(li);
  });
  document.getElementById('stats').innerText = 'Demo: Total students: 5 — Average progress: 73%';
}

checkBackend();
