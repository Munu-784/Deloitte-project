const teacher = document.getElementById("teacher");
const subject = document.getElementById("subject");
const msg = document.getElementById("aiMessage");
const list = document.getElementById("allocations");

const aiTips = [
  "🤖 Analyzing teaching capacity...",
  "📊 Balancing workload intelligently...",
  "✨ AI recommends this pairing!",
  "🚀 Optimizing academic resources..."
];

fetch("http://localhost:3000/api/teachers")
  .then(res => res.json())
  .then(data => {
    teacher.innerHTML = "<option>Select Teacher</option>";
    data.forEach(t => teacher.innerHTML += `<option>${t.name}</option>`);
  });

fetch("http://localhost:3000/api/subjects")
  .then(res => res.json())
  .then(data => {
    subject.innerHTML = "<option>Select Subject</option>";
    data.forEach(s => subject.innerHTML += `<option>${s.subject_name}</option>`);
  });

document.getElementById("allocateBtn").onclick = () => {
  msg.textContent = aiTips[Math.floor(Math.random() * aiTips.length)];

  fetch("http://localhost:3000/api/allocate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      teacher: teacher.value,
      subject: subject.value
    })
  })
  .then(res => res.text())
  .then(text => {
    msg.textContent = text;
    loadAllocations();
  });
};

function loadAllocations() {
  fetch("http://localhost:3000/api/allocations")
    .then(res => res.json())
    .then(data => {
      list.innerHTML = "";
      data.forEach(a => {
        list.innerHTML += `<li>${a.name} → ${a.subject_name}</li>`;
      });
    });
}
loadAllocations();