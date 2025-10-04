let intervalId = null;
let isRunning = false;
let lapCount = 0;
let startTime = 0;
let elapsedTime = 0;

const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsContainer = document.getElementById("lapsContainer");
const lapsList = document.getElementById("lapsList");

// SAVE STATE FUNCTION
function saveState() {
  const state = {
    startTime,
    elapsedTime,
    isRunning,
    lapCount,
    laps: lapsList.innerHTML // Save laps too!
  };
  localStorage.setItem("stopwatchState", JSON.stringify(state));
}

// LOAD STATE ON PAGE LOAD
window.onload = function () {
  const saved = localStorage.getItem("stopwatchState");
  if (saved) {
    const state = JSON.parse(saved);
    elapsedTime = state.elapsedTime;
    isRunning = state.isRunning;
    lapCount = state.lapCount || 0;
    
    // Restore laps
    if (state.laps) {
      lapsList.innerHTML = state.laps;
      lapsContainer.style.display = "block";
    }

    if (isRunning) {
      startTime = Date.now() - elapsedTime;
      intervalId = setInterval(updateTime, 10);
      startBtn.textContent = "Pause";
      startBtn.classList.remove("btn-start");
      startBtn.classList.add("btn-pause");
      lapBtn.disabled = false;
      resetBtn.disabled = false;
    } else {
      updateTime();
      if (elapsedTime > 0) {
        startBtn.textContent = "Resume";
        resetBtn.disabled = false;
      }
    }
  }
};

function updateTime() {
  if (isRunning) {
    let now = Date.now();
    elapsedTime = now - startTime;
  }
  
  let hours = Math.floor(elapsedTime / 3600000);
  let minutes = Math.floor((elapsedTime % 3600000) / 60000);
  let seconds = Math.floor((elapsedTime % 60000) / 1000);
  let milliseconds = Math.floor((elapsedTime % 1000) / 10);

  timeDisplay.textContent =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(2, "0");
  
  saveState();
}

// START/PAUSE BUTTON
startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    intervalId = setInterval(updateTime, 10);
    startBtn.textContent = "Pause";
    lapBtn.disabled = false;
    resetBtn.disabled = false;
    startBtn.classList.remove("btn-start");
    startBtn.classList.remove('btn-paused');
    startBtn.classList.add("btn-pause");
    saveState();
  } else {
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    lapBtn.disabled = true;
    startBtn.textContent = "Resume";
    startBtn.classList.add("btn-start");
    startBtn.classList.remove("btn-pause");
    startBtn.classList.add('btn-paused');
    saveState();
  }
});

// RESET BUTTON
resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  isRunning = false;
  lapCount = 0;
  startTime = 0;
  elapsedTime = 0;
  lapsContainer.style.display = "none";
  timeDisplay.textContent = "00:00:00.00";
  startBtn.textContent = "Start";
  resetBtn.disabled = true;
  startBtn.classList.add("btn-start");
  startBtn.classList.remove("btn-pause");
  lapsList.innerHTML = "";
  lapBtn.disabled = true;
  localStorage.removeItem("stopwatchState");
});

// LAP BUTTON
lapBtn.addEventListener("click", () => {
  if (isRunning) {
      lapCount++;
    const lapTime = timeDisplay.textContent;
    const lapItem = document.createElement("div");
    lapItem.style.display = "flex";
    lapItem.style.justifyContent = "space-around";
    lapItem.style.alignItems = "center";
    lapItem.style.marginBottom = "8px";
    lapItem.style.padding = "6px 10px";
    lapItem.style.border = "1px solid #ccc";
    lapItem.style.borderRadius = "6px";
    lapItem.style.background = "#f8f9fa";

    // Show lap number on left, time on right
    lapItem.innerHTML = `
      <span><strong>Lap ${lapCount}</strong></span>
      <span>${lapTime}</span>
    `;

    // Add to list (newest at top)
    lapsList.prepend(lapItem);
    document.getElementById("lapsContainer").style.display = "block";
    saveState()
    saveState(); 
  }
});

