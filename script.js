let notes = JSON.parse(localStorage.getItem("notes")) || [];
displayNotes();

function addNote() {
    let noteText = document.getElementById("noteInput").value;

    if (noteText === "") {
        alert("Please enter a note");
        return;
    }

    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteInput").value = "";
    displayNotes();
}

function displayNotes() {
    let list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach((note, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${note}
            <div>
                <button onclick="editNote(${index})">Edit</button>
                <button onclick="deleteNote(${index})">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

function editNote(index) {
    let newNote = prompt("Edit your note:", notes[index]);
    if (newNote !== null) {
        notes[index] = newNote;
        localStorage.setItem("notes", JSON.stringify(notes));
        displayNotes();
    }
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}
