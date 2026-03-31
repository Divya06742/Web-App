document.addEventListener("DOMContentLoaded", () => {

   
    let habits = loadData("dlm_habit_tracker", []);

    const input = document.getElementById("habitInput");
    const addBtn = document.getElementById("addHabitBtn");
    const table = document.getElementById("habitTable");

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];


    //  RENDER 
    function renderHabits() {
        table.innerHTML = "";

        habits.forEach((habit, hIndex) => {

            const tr = document.createElement("tr");

            let row = `<td>${habit.name}</td>`;

            let completedCount = 0;

            
            habit.days.forEach((day, dIndex) => {

                if (day) completedCount++;

                row += `
                    <td class="check" data-h="${hIndex}" data-d="${dIndex}">
                        ${day ? "✔" : ""}
                    </td>
                `;
            });

            // Percentage
            let percent = Math.round((completedCount / 7) * 100);

            row += `<td>${percent}%</td>`;

            // Delete button
            row += `
                <td>
                    <button class="delete-btn" data-h="${hIndex}">Delete</button>
                </td>
            `;

            tr.innerHTML = row;

            table.appendChild(tr);
        });
    }

    renderHabits();


    //  ADD HABIT 
    addBtn.addEventListener("click", () => {

        const name = input.value.trim();

        if (!name) {
            alert("Enter habit!");
            return;
        }

        habits.push({
            name,
            days: [false, false, false, false, false, false, false]
        });

        saveData("dlm_habit_tracker", habits);

        input.value = "";

        renderHabits();
    });


    // CLICK EVENTS 
    table.addEventListener("click", (e) => {

        // Delete habit
        if (e.target.classList.contains("delete-btn")) {
            const index = e.target.getAttribute("data-h");

            habits.splice(index, 1);

            saveData("dlm_habit_tracker", habits);

            renderHabits();
            return;
        }

       
        if (!e.target.classList.contains("check")) return;

        const hIndex = e.target.getAttribute("data-h");
        const dIndex = e.target.getAttribute("data-d");

        habits[hIndex].days[dIndex] = !habits[hIndex].days[dIndex];

        saveData("dlm_habit_tracker", habits);

        renderHabits();
    });

});


//  STORAGE HELPERS
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadData(key, defaultValue) {
    return JSON.parse(localStorage.getItem(key)) || defaultValue;
}