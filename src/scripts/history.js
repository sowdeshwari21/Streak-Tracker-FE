const userId = localStorage.getItem("userId");

async function loadHistory() {
  const history = await apiRequest(`/studies/history/${userId}`);
  const table = document.getElementById("historyTable");

  history?.data.map((log) => {
    const row = `
      <tr>
        <td>${log.subject}</td>
        <td>${log.hoursStudied}</td>
        <td>${log.studyDate}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

loadHistory();
