const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
let currentDayIndex = 0;

const schedule = {
  "Monday": [
    {time: "8:00 - 8:45", lesson: "Sleeping class", id: "sleeping-desc"},
    {time: "9:00 - 9:45", lesson: "Sleeping class", id: "sleeping-desc"},
    {time: "10:00 - 10:45", lesson: "Science class", id: "science-desc"},
    {time: "11:00 - 11:45", lesson: "History class", id: "history-desc"},
    {time: "12:00 - 12:45", lesson: "History class", id: "history-desc"}
  ],
  "Tuesday": [
    {time: "8:00 - 8:45", lesson: "Gaming class", id: "gaming-desc"},
    {time: "9:00 - 9:45", lesson: "Gaming class", id: "gaming-desc"},
    {time: "10:00 - 10:45", lesson: "Math", id: "math-desc"},
    {time: "11:00 - 11:45", lesson: "English class", id: "english-desc"},
    {time: "12:00 - 12:45", lesson: "Swimming class", id: "swimming-desc"},
    {time: "13:00 - 13:45", lesson: "Swimming class", id: "swimming-desc"}
  ],
  "Wednesday": [
    {time: "8:00 - 8:45", lesson: "English class", id: "english-desc"},
    {time: "9:00 - 9:45", lesson: "Math", id: "math-desc"},
    {time: "10:00 - 10:45", lesson: "Science class", id: "science-desc"},
    {time: "11:00 - 11:45", lesson: "Science class", id: "science-desc"},
    {time: "12:00 - 12:45", lesson: "Football class", id: "football-desc"},
    {time: "13:00 - 13:45", lesson: "Football class", id: "football-desc"}
  ],
  "Thursday": [
    {time: "8:00 - 8:45", lesson: "Bike class", id: "bike-desc"},
    {time: "9:00 - 9:45", lesson: "Bike class", id: "bike-desc"},
    {time: "10:00 - 10:45", lesson: "English class", id: "english-desc"},
    {time: "11:00 - 11:45", lesson: "Music class", id: "music-desc"},
    {time: "12:00 - 12:45", lesson: "Music class", id: "music-desc"}
  ],
  "Friday": [
    {time: "8:00 - 8:45", lesson: "Cooking class", id: "cooking-desc"},
    {time: "9:00 - 9:45", lesson: "Cooking class", id: "cooking-desc"},
    {time: "10:00 - 11:00", lesson: "Cooking class", id: "cooking-desc"}
  ]
};

const descriptionsData = [
  {id: "sleeping-desc", name: "Sleeping class", text: "In this class we will be just relaxing. You can sleep, relax, listen to music or just chill."},
  {id: "gaming-desc", name: "Gaming class", text: "In this class we will be gaming. You can take your device from home or borrow from school. You can play any game you want, there are no limits."},
  {id: "swimming-desc", name: "Swimming class", text: "In this class you can learn how to swim or just swim and relax with your friends."},
  {id: "football-desc", name: "Football class", text: "In this class we play football for an hour. We prepare for tournaments against other schools."},
  {id: "cooking-desc", name: "Cooking class", text: "You can learn how to cook some food in class. At the end of the lesson you can eat whatever you cooked. We will teach students how to cook healthy and tasty."},
  {id: "bike-desc", name: "Bike class", text: "In this class we will ride bikes together. Beginners will learn how to ride a bike, advanced students will ride together around school."},
  {id: "science-desc", name: "Science class", text: "Hands-on experiments and exciting discoveries about how our world works."},
  {id: "history-desc", name: "History class", text: "Travel through time and explore the most fascinating moments in human history."},
  {id: "math-desc", name: "Math", text: "Creative mathematics where numbers become logic, patterns and real problem solving."},
  {id: "english-desc", name: "English class", text: "Fun and interactive English lessons focused on speaking, listening and creativity."},
  {id: "music-desc", name: "Music class", text: "Express yourself through music. Learn instruments, rhythm and create together."}
];

function renderDayButtons() {
  const container = document.getElementById('dayButtons');
  container.innerHTML = '';

  days.forEach((day, index) => {
    const btn = document.createElement('button');
    btn.className = `day-btn px-10 py-6 text-lg`;
    btn.textContent = day;
    btn.onclick = () => loadDay(index);
    container.appendChild(btn);
  });
  loadDay(0);
}

function loadDay(index) {
  currentDayIndex = index;
  const dayName = days[index];
  document.getElementById('currentDay').textContent = dayName;

  document.querySelectorAll('.day-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });

  const grid = document.getElementById('scheduleGrid');
  grid.innerHTML = '';

  schedule[dayName].forEach(slot => {
    const card = document.createElement('div');
    card.className = `lesson-card cursor-pointer`;
    card.innerHTML = `
      <div class="flex justify-between items-start">
        <div>
          <div class="text-amber-600 font-medium tracking-widest text-sm">${slot.time}</div>
          <div class="text-2xl font-semibold text-gray-900 mt-3">${slot.lesson}</div>
        </div>
        <div class="text-4xl opacity-10">✦</div>
      </div>
    `;
    card.onclick = () => {
      const target = document.getElementById(slot.id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.add('ring-4', 'ring-amber-300');
        setTimeout(() => target.classList.remove('ring-4', 'ring-amber-300'), 2000);
      }
    };
    grid.appendChild(card);
  });
}

function renderDescriptions() {
  const container = document.getElementById('descriptions');
  container.innerHTML = '';

  descriptionsData.forEach(item => {
    const card = document.createElement('div');
    card.id = item.id;
    card.className = `detail-card`;
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p class="text-gray-600 leading-relaxed text-[1.1rem]">${item.text}</p>
    `;
    container.appendChild(card);
  });
}

window.onload = () => {
  renderDayButtons();
  renderDescriptions();
};