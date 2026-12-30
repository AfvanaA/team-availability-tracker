const membersContainer = document.getElementById("membersContainer");
const availableCount = document.getElementById("availableCount");
const errorMessage = document.getElementById("errorMessage");

let members = [];

async function loadMembers() {
    try {
        const response = await fetch("/members");

        if (!response.ok) {
            throw new Error("Unable to load team members.");
        }

        members = await response.json();
        renderMembers();

    } catch (error) {
        membersContainer.textContent = "Unable to load members. Please refresh.";
        errorMessage.textContent = error.message;
    }
}

function renderMembers() {
    membersContainer.innerHTML = "";

    const available = members.filter(member => Boolean(member.available)).length;
    availableCount.textContent = `${available} / ${members.length}`;

    members.forEach(member => {
        const isAvailable = Boolean(member.available);

        const card = document.createElement("div");
        card.className = `member-card ${isAvailable ? "available" : "unavailable"}`;

        card.innerHTML = `
            <h3>${member.name}</h3>
            <p>${member.role}</p>
            <div class="status">
                ${isAvailable ? "Available" : "Unavailable"}
            </div>
            <div class="toggle-container">
                <input
                    type="checkbox"
                    class="toggle"
                    ${isAvailable ? "checked" : ""}
                    aria-label="Toggle availability for ${member.name}"
                >
                <span>${isAvailable ? "Online" : "Offline"}</span>
            </div>
        `;

        const toggle = card.querySelector(".toggle");

        toggle.addEventListener("change", () => {
            updateAvailability(member.id, toggle, !isAvailable);
        });

        membersContainer.appendChild(card);
    });
}

async function updateAvailability(id, toggle, newStatus) {
    toggle.disabled = true;
    errorMessage.textContent = "";

    try {
        const response = await fetch(`/members/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                available: newStatus
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update availability.");
        }

        const updatedMember = await response.json();

        const member = members.find(item => item.id === id);
        member.available = updatedMember.available;

        renderMembers();

    } catch (error) {
        toggle.checked = !newStatus;
        toggle.disabled = false;
        errorMessage.textContent = "Update failed. Please try again.";
    }
}

loadMembers();
