import { NoteListComponent } from "./components/NoteList";
import { CreateNoteComponent } from "./components/CreateNote";

export function router(path: string) {
  const app = document.getElementById("app")!;
  app.innerHTML = "";

  if (path === "/create") {
    app.appendChild(CreateNoteComponent(navigate));
  } else {
    app.appendChild(NoteListComponent());
  }
}

export function navigate(path: string) {
  history.pushState({}, "", path);
  router(path);
}

window.onpopstate = () => {
  router(location.pathname);
};
