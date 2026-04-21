// DOM ELEMENTS
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesGrid = document.getElementById("notesGrid");
const countText = document.getElementById("countText");
const searchInput = document.getElementById("searchInput");

let notes = [];

/* LOADING STATE */
function showLoading(){
  notesGrid.innerHTML = `<p style="color:gray;">Loading...</p>`;
}

/* FETCH NOTES */
async function loadNotes(){
  try{
    showLoading();

    const res = await fetch("/notes");
    notes = await res.json();

    render();
  } catch(err){
    notesGrid.innerHTML = `<p style="color:red;">Failed to load notes</p>`;
  }
}

/* SAVE NOTE */
async function saveNote(note){
  await fetch("/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note)
  });

  loadNotes();
}

/* DELETE NOTE */
async function deleteNote(id){

  const confirmDelete = confirm("Delete this note?");
  if(!confirmDelete) return;

  await fetch(`/notes/${id}`, {
    method: "DELETE"
  });

  loadNotes();
}

/* EDIT NOTE */
async function editNote(id){

  const note = notes.find(n => n.id === id);
  const updated = prompt("Edit note:", note.text);

  if(updated && updated.trim()){

    await fetch(`/notes/${id}`, {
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

/* RENDER */
function render(filter = ""){

  notesGrid.innerHTML = "";

  const filteredNotes = notes.filter(n =>
    n.text.toLowerCase().includes(filter.toLowerCase())
  );

  if(filteredNotes.length === 0){
    notesGrid.innerHTML = `
      <p style="color:gray;font-size:14px;">
        No matching notes
      </p>`;
    countText.textContent = "0 notes";
    return;
  }

  filteredNotes.forEach((n) => {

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
    editBtn.onclick = () => editNote(n.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteNote(n.id);

    actions.append(editBtn, deleteBtn);
    card.append(text, date, actions);

    notesGrid.appendChild(card);
  });

  countText.textContent = `${filteredNotes.length} note${filteredNotes.length !== 1 ? "s" : ""}`;
}

/* EVENTS */
addNoteBtn.onclick = add;

noteInput.addEventListener("keypress", e => {
  if(e.key === "Enter") add();
});

/* SEARCH */
searchInput.addEventListener("input", (e)=>{
  render(e.target.value);
});

/* INIT */
loadNotes();