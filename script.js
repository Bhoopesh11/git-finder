document.getElementById("button").addEventListener("click", searchUser);

async function searchUser() {

    const username = document.getElementById("input").value.trim();
    const result = document.getElementById("Search");

    if (username === "") {
        result.innerHTML = "❌ Please enter a GitHub username.";
        return;
    }

    try {

        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        result.innerHTML = `
            <img src="${data.avatar_url}" alt="Profile Picture" width="120"><br><br>

            <strong>Name:</strong> ${data.name || "No Name Available"}<br>

            <strong>Username:</strong> ${data.login}<br>

            <strong>Bio:</strong> ${data.bio || "No Bio"}<br>

            <strong>Followers:</strong> ${data.followers}<br>

            <strong>Following:</strong> ${data.following}<br>

            <strong>Public Repositories:</strong> ${data.public_repos}<br>

            <strong>Location:</strong> ${data.location || "Not Available"}<br><br>

            <a href="${data.html_url}" target="_blank">
                View GitHub Profile
            </a>
        `;

    } catch (error) {

        result.innerHTML = "❌ User not found.";
    }
}