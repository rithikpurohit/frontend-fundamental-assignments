import { router, navigate } from "./router";

document.body.innerHTML = `
  <nav>
    <a href="/" id="home">Home</a>
    <a href="/create" id="create">Create Note</a>
  </nav>
  <div id="app"></div>
`;

document.getElementById("home")!.onclick = e => {
  e.preventDefault();
  navigate("/");
};

document.getElementById("create")!.onclick = e => {
  e.preventDefault();
  navigate("/create");
};

router(location.pathname);
