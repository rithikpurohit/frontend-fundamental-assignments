import type { Note } from "../types";

export function NoteItemComponent(note: Note): HTMLElement {
    const noteItem = document.createElement("div");
    noteItem.className = "note-item";
    
    noteItem.innerHTML = `
        <h2>${note.title}</h2>
        <p>${note.content}</p>
        <small>Created at: ${note.createdAt.toLocaleString()}</small>
        <br/>
        <small>Updated at: ${note.updatedAt.toLocaleString()}</small>
    `;
    
    return noteItem;
}