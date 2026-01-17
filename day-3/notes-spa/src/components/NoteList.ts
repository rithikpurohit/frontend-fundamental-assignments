import { notes } from "../store";
import { NoteItemComponent } from "./NoteItem";

export function NoteListComponent(): HTMLElement {
  const container = document.createElement("div");

  const heading = document.createElement("h2");
  heading.textContent = "All Notes";

  const list = document.createElement("div");

  notes.forEach(note => {
    list.appendChild(NoteItemComponent(note));
  });

  container.append(heading, list);

  return container;
}
