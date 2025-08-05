document.getElementById("github-form").addEventListener("submit", function (e) {
  e.preventDefault(); // User Story 5
  const username = document.getElementById("username").value.trim();
  const repoList = document.getElementById("repo-list");
  repoList.innerHTML = "";
  if (!username) return;
  fetch("https://api.github.com/users/" + username + "/repos") // User Story 6
    .then((response) => response.json())
    .then((data) => {
      if (Array.isArray(data)) {
        if (data.length === 0) {
          repoList.innerHTML = "<li>No repos found.</li>";
        } else {
          data.forEach((repo) => {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = repo.html_url;
            a.textContent = repo.name;
            a.target = "_blank"; // User Story 8
            li.appendChild(a);
            repoList.appendChild(li); // User Story 7
          });
        }
      } else {
        repoList.innerHTML = "<li>User not found or error occurred.</li>";
      }
    })
    .catch(() => {
      repoList.innerHTML = "<li>Error fetching repos.</li>";
    });
});
