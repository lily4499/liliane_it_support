viewer.addEventListener("close", () => viewer.classList.remove("reading"));
document.querySelectorAll(".viewResume").forEach(
  (button) =>
    (button.onclick = () => {
      viewer.classList.add("reading");
      $("caption").textContent = "Liliane Konissi · Resume";
      $("media").replaceChildren($("resumeSheet").content.cloneNode(true));
      $("media").querySelector("a").href =
        document.querySelector("a.resume").href;
      const photo = $("media").querySelector("img");
      photo.onclick = $("zoomResume").onclick = () => {
        $("zoomResume").textContent = photo.classList.toggle("zoom")
          ? "Zoom out"
          : "Zoom in";
      };
      viewer.showModal();
      viewer.scrollTop = 0;
    }),
);
