const addBtn = document.getElementById("addBtn");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");

const doneSound = document.getElementById("doneSound");

const darkBtn = document.getElementById("darkModeBtn");

const resultBox = document.getElementById("resultBox");

darkBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

function getEvaluation() {

  const arr = [

    {
      score: "⭐ Excellent",
      tip: "Amazing focus!",
      advice: "Keep going 🚀"
    },

    {
      score: "👍 Good",
      tip: "Nice work!",
      advice: "Try reducing distractions 💬"
    },

    {
      score: "⏳ Improve",
      tip: "Break tasks into smaller parts",
      advice: "Stay consistent 🧠"
    }

  ];

  return arr[Math.floor(Math.random() * arr.length)];
}

function showResult(result) {

  resultBox.innerHTML =
    result.score + "<br>" +
    result.tip + "<br>" +
    result.advice;

  resultBox.style.display = "block";

  setTimeout(() => {
    resultBox.style.display = "none";
  }, 4000);
}

addBtn.addEventListener("click", function () {

  const taskText = taskInput.value;

  if(taskText === ""){

    alert("Please enter a task");

    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
  
    <span>${taskText}</span>

    <span class="timer">00:00</span>

    <div class="buttons">

      <button class="doneBtn">
        Done
      </button>

      <button class="deleteBtn">
        Remove
      </button>

      <div class="pinContainer">

        <button class="pinBtn">
          Pin
        </button>

        <select class="timeOptions">
          <option value="15">15 Min</option>
          <option value="30">30 Min</option>
          <option value="60">1 Hour</option>
          <option value="120">2 Hours</option>
        </select>

      </div>

      <button class="startTimer">
        Start
      </button>

    </div>
  `;

  taskList.appendChild(li);

  taskInput.value = "";

  const doneBtn = li.querySelector(".doneBtn");

  const deleteBtn = li.querySelector(".deleteBtn");

  const pinBtn = li.querySelector(".pinBtn");

  const timeOptions = li.querySelector(".timeOptions");

  const startTimerBtn = li.querySelector(".startTimer");

  const timerDisplay = li.querySelector(".timer");

  doneBtn.addEventListener("click", function () {

    li.classList.toggle("completed");

    doneSound.currentTime = 0;

    doneSound.play();

  });

  deleteBtn.addEventListener("click", function () {

    li.remove();

  });

  pinBtn.addEventListener("click", function () {

    timeOptions.classList.toggle("show");

  });

  startTimerBtn.addEventListener("click", function () {

    let selectedTime = Number(timeOptions.value) * 60;

    let time = selectedTime;

    let interval = setInterval(() => {

      let m = Math.floor(time / 60);

      let s = time % 60;

      timerDisplay.textContent =
        m + ":" + (s < 10 ? "0" : "") + s;

      time--;

      if (time < 0) {

        clearInterval(interval);

        const result = getEvaluation();

        showResult(result);

        doneSound.currentTime = 0;

        doneSound.play();

        li.classList.add("completed");
      }

    }, 1000);

  });

});