        const searchButton = document.querySelector("#Search");
        const usernameInput = document.querySelector("#username");
        const card = document.querySelector("#card");

        async function getInfo(username) {
            if (!username) {
                card.style.display = "block";
                card.textContent = "Enter a GitHub username.";
                return;
            }

            try {
                const response = await fetch(
                    `https://api.github.com/users/${encodeURIComponent(username)}`
                );

                if (!response.ok) {
                    card.style.display = "block";
                    card.textContent = "GitHub user not found.";
                    return;
                }

                const user = await response.json();

                card.innerHTML = `
                    <img src="${user.avatar_url}" alt="${user.login}'s avatar">
                    <h2>${user.name || user.login}</h2>
                    <p>@${user.login}</p>
                    <p>${user.bio || "No bio available."}</p>
                    <a href="${user.html_url}" target="_blank" rel="noopener">
                        View GitHub profile
                    </a>
                `;
                card.style.display = "block";
            } catch (error) {
                card.style.display = "block";
                card.textContent = "Could not load the profile. Check your connection.";
                console.error(error);
            }
        }

        searchButton.addEventListener("click", () => {
            getInfo(usernameInput.value.trim());
        });
        usernameInput.addEventListener("keydown", (e) => {
            if (e.key==="Enter") {
                getInfo(usernameInput.value.trim());                
            }
        });