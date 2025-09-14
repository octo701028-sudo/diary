function renderChart() {
  const ctx = document.getElementById('lollipopChart').getContext('2d');
  const data = [];
  const labels = [];
  for (let i = 1; i <= 21; i++) {
    const score = localStorage.getItem("day"+i);
    if (score) {
      labels.push("Day "+i);
      data.push(score);
    }
  }
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: '每日狀態 (1-5)',
        data: data,
        backgroundColor: '#c5b358'
      }]
    },
    options: {
      plugins: {legend: {display: false}},
      scales: {y: {min: 0, max: 5, ticks: {stepSize: 1}}}
    }
  });
}
renderChart();