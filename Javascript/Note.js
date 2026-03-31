// Get elements from HTML
const noteInput = document.getElementById("new-note-input");
const addNoteBtn = document.getElementById("add-note-btn");
const notesList = document.querySelector(".notes-list");

// Load notes from browser storage when page opens
function loadNotes() {
  const savedNotes = localStorage.getItem("notes");
  if (savedNotes !== null && savedNotes !== "") {
    const notes = JSON.parse(savedNotes);
    notes.forEach((note) => displayNote(note));
  }
}

// Display a note on the page
function displayNote(noteText) {
  const listItem = document.createElement("li");
  listItem.textContent = noteText;

  // Add delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = function () {
    listItem.remove();
    saveNotes();
  };

  listItem.appendChild(deleteBtn);
  notesList.appendChild(listItem);
}

// Save all notes to browser storage
function saveNotes() {
  const allNotes = [];
  document.querySelectorAll(".notes-list li").forEach((li) => {
    allNotes.push(li.textContent.replace("Delete", ""));
  });
  localStorage.setItem("notes", JSON.stringify(allNotes));
}

// Add note when button is clicked
addNoteBtn.addEventListener("click", function () {
  const noteText = noteInput.value.trim();

  if (noteText !== "") {
    displayNote(noteText);
    saveNotes();
    noteInput.value = "";
  }
});

// Load notes on page start
loadNotes();
