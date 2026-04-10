// DOM ELEMENTS
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesGrid = document.getElementById("notesGrid");
const countText = document.getElementById("countText");

// load saved notes (localStorage "fake DB")
let notes = JSON.parse(localStorage.getItem("notes")) || [];

/* SAVE TO STORAGE */
function save(){
  localStorage.setItem("notes", JSON.stringify(notes));
}

/* UPDATE UI COUNT (+1) */
function updateCount(){
  countText.textContent = `${notes.length} note${notes.length !== 1 ? "s" : ""}`;
}

/* RENDER NOTES */
function render(){

  notesGrid.innerHTML = "";

  // empty state (no notes)
  if(notes.length === 0){
    notesGrid.innerHTML = `
       
    <p style="color:gray;font-size:14px;">
        Your story starts with one note🖊️
      </p>`;
    updateCount();
    return;
  }

  // create cards dynamically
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

    // EDIT BUTTON
    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "Edit";

    editBtn.onclick = () => editNote(i);

    // DELETE BUTTON
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = () => deleteNote(i);

    actions.append(editBtn, deleteBtn);

    card.append(text, date, actions);

    notesGrid.appendChild(card);
  });

  updateCount();
}

/* ADD NOTE */
function add(){

  const value = noteInput.value.trim();

  if(!value) return;

  notes.push({
    text:value,
    date:new Date().toLocaleString()
  });

  noteInput.value = "";

  save();
  render();
}

/* DELETE NOTE */
function deleteNote(i){
  notes.splice(i,1);
  save();
  render();
}

/* EDIT NOTE */
function editNote(i){

  const updated = prompt("Edit note:", notes[i].text);

  if(updated && updated.trim()){
    notes[i].text = updated;
    save();
    render();
  }
}

/* EVENTS */
addNoteBtn.onclick = add;

noteInput.addEventListener("keypress",(e)=>{
  if(e.key === "Enter") add();
});

/* INITIAL LOAD */
render();