import { notes } from "../store";

export function CreateNoteComponent(navigate: (path: string) => void): HTMLElement {
    let title = "";
    let content = "";

    const form = document.createElement("form");

    const titleInput = document.createElement("input");
    titleInput.placeholder = "Title";
    titleInput.oninput = (e) => {
        const target = e.target as HTMLInputElement;
        title = target.value;
    }

    const contentInput = document.createElement("textarea");
    contentInput.placeholder = "Content";
    contentInput.oninput = (e) => {
        const target = e.target as HTMLTextAreaElement;
        content = target.value;
    }

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Create Note";

    form.onsubmit = (e) => {
        e.preventDefault();
        const newNote = {
            id: crypto.randomUUID(),
            title,
            content,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        notes.push(newNote);
        form.reset();
        title = "";
        content = "";

        navigate("/");
    }

    form.appendChild(titleInput);
    form.appendChild(contentInput);
    form.appendChild(submitButton);

    return form;

}