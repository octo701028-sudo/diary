let currentDay = parseInt(localStorage.getItem("currentDay")) || 1;
const practiceDiv = document.getElementById("practice-content");
const oilDiv = document.getElementById("oil");
const progressDiv = document.getElementById("progress");
const buttons = document.querySelectorAll(".emoji-buttons button");

function loadPractice(day) {
  const p = practices.find(pr => pr.day === day);
  if (p) {
    practiceDiv.innerHTML = `
      <p><b>核心宣言：</b>${p.declaration}</p>
      <p><b>今日頻率：</b>${p.freq}</p>
      <p><b>小選擇練習：</b>${p.choice}</p>
      <p><b>顯化證據提示：</b>${p.evidence}</p>
      <p><b>否定轉化引導：</b>${p.transform}</p>
    `;
    oilDiv.innerHTML = `<b>今日精油：</b>${p.oil}`;
    progressDiv.innerText = `已完成 ${day-1}/21 天`;
  }
}
loadPractice(currentDay);

buttons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    if (localStorage.getItem("checkedDay" + currentDay)) {
      alert("今天已打卡！");
      return;
    }
    localStorage.setItem("checkedDay" + currentDay, true);
    localStorage.setItem("day" + currentDay, index+1);
    if (currentDay < 21) {
      currentDay++;
      localStorage.setItem("currentDay", currentDay);
    }
    loadPractice(currentDay);
    renderChart();
  });
});