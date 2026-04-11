// DOM ELEMENTS
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesGrid = document.getElementById("notesGrid");
const countText = document.getElementById("countText");

// NOTES STATE (now comes from backend)
let notes = [];

/* FETCH NOTES FROM SERVER */
async function loadNotes(){
  const res = await fetch("/notes");
  notes = await res.json();
  render();
}

/* SAVE NOTE TO SERVER */
async function saveNote(note){
  await fetch("/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note)
  });

  loadNotes();
}

/* DELETE NOTE */
async function deleteNote(index){
  await fetch(`/notes/${index}`, {
    method: "DELETE"
  });

  loadNotes();
}

/* EDIT NOTE */
async function editNote(index){

  const updated = prompt("Edit note:", notes[index].text);

  if(updated && updated.trim()){

    await fetch(`/notes/${index}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: updated })
    });

    loadNotes();
  }
}

/* ADD NOTE */
function add(){

  const value = noteInput.value.trim();
  if(!value) return;

  saveNote({
    text: value,
    date: new Date().toLocaleString()
  });

  noteInput.value = "";
}

/* RENDER UI */
function render(){

  notesGrid.innerHTML = "";

  if(notes.length === 0){
    notesGrid.innerHTML = `
      <p style="color:gray;font-size:14px;">
        Your story starts with one note🖊️
      </p>`;
    countText.textContent = "0 notes";
    return;
  }

  notes.forEach((n, i) => {

    const card = document.createElement("div");
    card.className = "note";

    const text = document.createElement("div");
    text.className = "note-text";
    text.textContent = n.text;

    const date = document.createElement("div");
    date.className = "note-date";
    date.textContent = n.date;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editNote(i);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteNote(i);

    actions.append(editBtn, deleteBtn);
    card.append(text, date, actions);

    notesGrid.appendChild(card);
  });

  countText.textContent = `${notes.length} notes`;
}

/* EVENTS */
addNoteBtn.onclick = add;
noteInput.addEventListener("keypress", e => {
  if(e.key === "Enter") add();
});

/* INIT */
loadNotes();