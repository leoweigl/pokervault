fetch("/api/version")
    .then((res) => res.json())
    .then((data) => {
        document.querySelectorAll(".app-version").forEach((el) => {
            el.textContent = `v${data.version}`;
        });
    })
    .catch(() => {});
