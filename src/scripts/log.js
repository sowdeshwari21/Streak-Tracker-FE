const userId = localStorage.getItem("userId");

async function addLog() {
  const subject = document.getElementById("subject").value;
  const hoursStudied = document.getElementById("hours").value;
  const studyDate = document.getElementById("date").value;

  await apiRequest("/studies/log", "POST", {
    subject,
    hoursStudied,
    studyDate,
    user: {
      id: userId,
    },
  });

  alert("Log added!");
  window.location.href = "dashboard.html";
}
