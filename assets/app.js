const filters = [...document.querySelectorAll(".filter")];
const projects = [...document.querySelectorAll(".project")];

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projects.forEach((project) => {
      const categories = project.dataset.category.split(" ");
      project.hidden = selected !== "all" && !categories.includes(selected);
    });
  });
});

const formatRelativeDate = (isoDate) => {
  const days = Math.max(0, Math.floor((Date.now() - new Date(isoDate).getTime()) / 86400000));
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months === 1 ? "" : "s"} ago`;
};

fetch("https://api.github.com/users/shreynath/repos?per_page=100&sort=pushed", {
  headers: { Accept: "application/vnd.github+json" }
})
  .then((response) => {
    if (!response.ok) throw new Error("GitHub signal unavailable");
    return response.json();
  })
  .then((repos) => {
    document.querySelector("#repo-count").textContent = String(repos.length);
    const latest = repos.filter((repo) => !repo.fork).sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];
    document.querySelector("#latest-push").textContent = latest ? formatRelativeDate(latest.pushed_at) : "unavailable";
    document.querySelector("#signal-status").textContent = "live";
  })
  .catch(() => {
    document.querySelector("#latest-push").textContent = "see GitHub";
    document.querySelector("#signal-status").textContent = "cached";
  });
