// Get references to DOM elements
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task button click handler
addTaskBtn.addEventListener("click", function () {
  // Get input values
  const title = document.getElementById("taskTitle").value;
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  // Validate input
  if (title === "" || dueDate === "") {
    alert("Please enter task name and due date!");
    return;
  }

  // Create the task box element
  const taskBox = document.createElement("div");
  taskBox.className = "task-box";

  // Set the inner HTML for the task box
  taskBox.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between;">
      <div>
        <h3 style="margin:0; font-weight:600;">${title}</h3>
        <p style="margin:0; color:#bba6e8; font-size:1rem;">Due: ${dueDate}</p>
        <span class="priority-label" style="font-size:1.05rem; font-weight:bold; color:#a18cd1;">Priority: ${priority}</span>
      </div>
      <span class="progress-percent" style="font-weight:bold; min-width:48px; text-align:right; color:#bba6e8;">0%</span>
    </div>
    <div class="progress-bar">
      <div class="progress"></div>
    </div>
    <div class="task-actions">
      <button class="increase">+ Progress</button>
      <button class="delete">Delete</button>
    </div>
  `;

  // Add the new task to the task list
  taskList.appendChild(taskBox);

  // Reset input fields
  document.getElementById("taskTitle").value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("priority").selectedIndex = 1;

  // Progress bar logic
  const progress = taskBox.querySelector(".progress");
  const progressPercent = taskBox.querySelector(".progress-percent");
  let progressValue = 0;
  let removeTimeout = null;

  // Update the progress bar and percent display
  function updateProgress() {
    progress.style.width = progressValue + "%";
    progressPercent.textContent = progressValue + "%";
    if (progressValue > 0 && progressValue < 100) {
      progress.style.background = "#bba6e8";
      progressPercent.style.color = "#bba6e8";
      if (removeTimeout) {
        clearTimeout(removeTimeout);
        removeTimeout = null;
      }
    } else if (progressValue === 100) {
      // Change to green when complete
      progress.style.background = "#4caf50";
      progressPercent.style.color = "#4caf50";
      // Slide off and delete after 1 seconds
      if (!removeTimeout) {
        removeTimeout = setTimeout(() => {
          taskBox.style.transition = "transform 0.1s, opacity 0.1s";
          taskBox.style.transform = "translateX(100%)";
          taskBox.style.opacity = "0";
          setTimeout(() => {
            if (taskBox.parentNode) taskBox.parentNode.removeChild(taskBox);
          }, 500);
        }, 1000);
      }
    } else {
      progress.style.background = "#ede3fa";
      progressPercent.style.color = "#bba6e8";
      if (removeTimeout) {
        clearTimeout(removeTimeout);
        removeTimeout = null;
      }
    }
  }
  updateProgress();

  // Handle progress increase button
  taskBox.querySelector(".increase").addEventListener("click", function () {
    if (progressValue < 100) {
      progressValue += 20;
      updateProgress();
    }
  });

  // Handle delete button
  taskBox.querySelector(".delete").addEventListener("click", function () {
    taskList.removeChild(taskBox);
  });
});
