document.addEventListener("DOMContentLoaded", function () {
    // Initialize progress data
    const habits = JSON.parse(localStorage.getItem("habits")) || [];
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Calculate habit completion
    const completedHabits = habits.filter((h) => h.completed).length;
    const totalHabits = habits.length;
    const habitPercentage =
        totalHabits > 0
            ? Math.round((completedHabits / totalHabits) * 100)
            : 0;

    // Update habit completion display
    document.getElementById("habit-completion").innerText =
        `${completedHabits}/${totalHabits} Completed`;
    document.querySelector(".percent").innerText = `${habitPercentage}%`;

    // Update progress ring stroke-dashoffset
    const circumference = 2 * Math.PI * 68;
    const offset = circumference - (habitPercentage / 100) * circumference;
    document
        .querySelector(".ring")
        .setAttribute("stroke-dashoffset", offset);

    // Get today's tasks
    const today = new Date().toISOString().split("T")[0];
    const todayTasks = tasks.filter((t) => t.date === today);
    const completedTasks = todayTasks.filter((t) => t.completed).length;

    // Update task completion display
    document.getElementById("task-completion").innerText =
        todayTasks.length > 0
            ? `${completedTasks}/${todayTasks.length} Tasks Completed`
            : "0 Total Tasks";

    // Update greeting message with current date
    const dateOptions = { weekday: "long", month: "long", day: "numeric" };
    const currentDate = new Date().toLocaleDateString("en-US", dateOptions);
    document.getElementById("current-date").innerText = currentDate;
});



// document.addEventListener("DOMContentLoaded", () => {
//     const habits = window.loadData('dlm-habits' || []);
//     const tasks = window.loadData('dlm-tasks' || []);

//     const habitsProgressE1 = document.getElementById("habits-progress");
//     const tasksProgressE1 = document.getElementById("tasks-progress");
//     const habitsCircleE1 = document.getElementById("habits-circle");

//     if(habitsProgessE1) {
//         const totalHabits = habits.length;
//         const completedHabits = habits.filter(h => h.completed).length;
//         let percentage = 0;

//         if(totalHabits > 0) {
//             percentage = Math.round((completedHabits / totalHabits) * 100);
//         }
//         habitsProgressE1.textContent = `${completedHabits} / ${totalHabits} Habits Completed `;
//         if(habitsCircleE1) {
//             habitsCircleE1.style.setProperty('--progress',`{percentage}%`);
//             habitsCircleE1.querySelector('.progress-text').textContent = `${percentage}%`;
//         }
//         if(tasksProgressE1) {
//             tasksProgressE1.textContent = `${tasks.length} Total Tasks`;
//         }
//     }
// });


