new Chart(document.querySelector("#graph-inscriptions"), {
  type: "line",
  data: {
    labels: ["Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [
      {
        label: "Inscriptions",
        data: [32, 45, 28, 19],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        tension: 0.3
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

new Chart(document.querySelector("#graph-filieres"), {
  type: "doughnut",
  data: {
    labels: ["DMN", "Informatique", "Design", "Communication"],
    datasets: [
      {
        label: "Étudiants",
        data: [42, 36, 26, 20],
        backgroundColor: ["#2563eb", "#0ea5e9", "#10b981", "#f59e0b"]
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});
