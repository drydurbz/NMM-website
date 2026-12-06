// Optional site-wide JavaScript. Keep pages functional without JavaScript.


document.addEventListener("DOMContentLoaded", async () => {
    const panel = document.querySelector(".github-panel[data-github-repo]");
    if (!panel) return;

    const repo = panel.dataset.githubRepo;
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return;

    const elements = {
        availability: document.getElementById("github-availability"),
                          release: document.getElementById("github-release"),
                          stars: document.getElementById("github-stars"),
                          forks: document.getElementById("github-forks"),
                              status: document.getElementById("github-status"),
                          link: document.getElementById("github-repo-link")
    };

    const repoUrl = `https://github.com/${repo}`;

    elements.link.href = repoUrl;
    elements.link.hidden = false;

    try {
        const [repoResponse, releaseResponse] = await Promise.all([
            fetch(`https://api.github.com/repos/${repo}`),
                                                                  fetch(`https://api.github.com/repos/${repo}/releases?per_page=1`)
        ]);

        if (!repoResponse.ok) {
            throw new Error(`GitHub API returned ${repoResponse.status}`);
        }

        const repository = await repoResponse.json();

        elements.stars.textContent =
        repository.stargazers_count.toLocaleString();

        elements.forks.textContent =
        repository.forks_count.toLocaleString();

        if (releaseResponse.ok) {
            const releases = await releaseResponse.json();
            elements.release.textContent =
            releases.length ? releases[0].tag_name : "No published release";
        } else {
            elements.release.textContent = "No published release";
        }

        elements.availability.textContent = "Repository connected";
        elements.status.textContent =
        "Live repository information provided by GitHub.";

    } catch (error) {
        elements.availability.textContent = "Statistics unavailable";
        elements.status.textContent =
        "GitHub statistics could not be loaded. Use the repository link to visit the project.";
        console.error("GitHub panel:", error);
    }
});
