const userId = localStorage.getItem("userId");

if (!userId) {
  window.location.href = "login.html";
}

async function loadDashboard() {
  const streakData = await apiRequest(`/streaks/dashboard/${userId}`);
  const totalHours = await apiRequest(`/studies/total-hours/${userId}`);


  console.log(streakData);
  console.log(totalHours);
  

  document.getElementById("currentStreak").textContent = streakData.data.currentStreak;
  document.getElementById("longestStreak").textContent = streakData.data.longestStreak;
  document.getElementById("totalDays").textContent = streakData.data.totalStudyDays;
  document.getElementById("totalHours").textContent = totalHours.data;
}

function goToLog() {
  window.location.href = "add-log.html";
}

function goToHistory() {
  window.location.href = "history.html";
}

function logout() {
  localStorage.removeItem("userId");
  window.location.href = "login.html";
}

loadDashboard();
