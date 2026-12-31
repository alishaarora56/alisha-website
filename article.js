// Highlights the current section in the article sidebar.
(() => {
  const links = [...document.querySelectorAll(".toc a")];
  const headings = links.map((link) => document.getElementById(link.hash.slice(1)));
  const small = document.querySelector(".toc-small");

  const update = () => {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = headings.filter((heading) => heading.getBoundingClientRect().top <= 120).length - 1;
    if (atEnd) current = headings.length - 1;
    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  small.addEventListener("click", (event) => {
    if (event.target.closest("a")) small.open = false;
  });
})();
