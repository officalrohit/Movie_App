const daysContainer = document.getElementById("days");

const today = new Date();

for (let i = 0; i < 3; i++) {
  const date = new Date(today);
  date.setDate(today.getDate() + i);

  const month = date.toLocaleString("en-US", {
    month: "short",
  });

  const dayNumber = date.getDate();

  let label;

  if (i === 0) {
    label = "Today";
  } else if (i === 1) {
    label = "Tomorrow";
  } else {
    label = date.toLocaleString("en-US", {
      weekday: "long",
    });
  }

  const day = document.createElement("button");

  day.className = "day-item";

  if (i === 0) {
    day.classList.add("active");
  }

  day.innerHTML = `
        <span class="month">${month}</span>
        <span class="date">${dayNumber}</span>
        <span class="label">${label}</span>
    `;

  day.addEventListener("click", () => {
    document
      .querySelectorAll(".day-item")
      .forEach((item) => item.classList.remove("active"));

    day.classList.add("active");
    let selectedDate = dayNumber + " " + month;
    localStorage.setItem("selectedDate", selectedDate);
  });

  daysContainer.appendChild(day);
}

let month = document.querySelector(".month");
let date = document.querySelector(".date");

let byDefultDate = date.innerHTML + " " + month.innerHTML;

localStorage.setItem("selectedDate", byDefultDate);

