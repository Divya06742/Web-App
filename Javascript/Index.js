document.addEventListener("DOMContentLoaded",()=>{
    const habits = window.loadData('dlm-habits') || [];
    const tasks = window.loadData('dlm-tasks') || [];
    const profile = window.loadData('dlm-profile',{name:'user',goal:'be productive'});

    const greetingE1 = document.getElementById("greeting-message");
    const dateE1 = document.getElementById("current-date");

    if(greetingE1 && dateE1){
        const today = new Date();
        const options = {weekday:'long',year:'numeric',day:'numeric'};
        dateE1.textContent = `Today is ${today.toLocaleDateString(undefined,options)}`;

        const hour = today.getHours();
        let greeting = "good Evening";
        if(hour < 12)greeting = "good Morning";
        else if(hour < 18)greeting = "good Afternoon";
        greetingE1.textContent = `${greeting}, ${profile.name}!`;

        const totalHabitsE1 = document.getElementById("total-habits");
        const completedHabitsE1 = document.getElementById("completed-habits");
        const totalTasksE1 = document.getElementById("total-tasks");

        if(totalHabitsE1)totalHabitsE1.textContent = habits.length;
        if(completedHabitsE1) {
            const completed = habits.filter(h => h.completed).length;
            completedHabitsE1.textContent = completed;
        }
        if(totalTasksE1)totalTasksE1.textContent = tasks.length;
    }
}) 
  

    
