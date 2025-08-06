const addButton = document.getElementById("addButton");
const input = document.getElementById("noteInput");
const list = document.getElementById("notesList");

function AddNote(){
    let note = input.value;

    let noteContainer = document.createElement("div")
    noteContainer.className ="text-white w-full border flex border-white bg-white/30 p-4 items-center rounded-xl justify-between"

    let noteText = document.createElement("p");
    noteText.className ="text-2xl font-semibold";
    noteText.textContent = note

    let deleteButton = document.createElement("button");
    deleteButton.className ="bg-red-600/60 font-semibold px-4 py-2 rounded-xl [backdrop-filter:blur(10px)] hover:bg-red-600/80 transition"
    deleteButton.innerText = "Delete"
    deleteButton.onclick = function(){
        noteContainer.remove();
    }

    noteContainer.appendChild(noteText);
    noteContainer.appendChild(deleteButton)
    list.appendChild(noteContainer);

    note ="";
}
addButton.onclick =() => AddNote();