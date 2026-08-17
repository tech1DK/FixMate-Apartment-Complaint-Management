let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

const form = document.getElementById("complaintForm");
const complaintList = document.getElementById("complaintList");
const message = document.getElementById("message");
const search = document.getElementById("search");
const filter = document.getElementById("filter");


// Submit Complaint
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const room = document.getElementById("room").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const description = document.getElementById("description").value.trim();
    const additional = document.getElementById("additional").value.trim();

    // Validation
    if (
        name === "" ||
        room === "" ||
        contact === "" ||
        category === "" ||
        priority === "" ||
        description === ""
    ) {

        message.textContent = "Please fill all required fields.";
        message.style.color = "red";

        return;
    }

    // Create complaint
    const complaint = {

        id: Date.now(),

        name: name,
        room: room,
        contact: contact,
        category: category,
        priority: priority,
        description: description,
        additional: additional,

        date: new Date().toLocaleDateString(),

        status: "Pending"
    };

    complaints.push(complaint);

    // Save to browser
    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    message.textContent = "Complaint submitted successfully!";
    message.style.color = "green";

    form.reset();

    displayComplaints();

});


// Display Complaints
function displayComplaints() {

    const searchText = search.value.toLowerCase();
    const selectedStatus = filter.value;

    complaintList.innerHTML = "";

    const filteredComplaints = complaints.filter(function(complaint) {

        const matchesSearch =
            complaint.category.toLowerCase().includes(searchText) ||
            complaint.description.toLowerCase().includes(searchText) ||
            complaint.room.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            complaint.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });


    if (filteredComplaints.length === 0) {

        complaintList.innerHTML =
            "<p>No complaints found.</p>";

        return;
    }


    filteredComplaints.forEach(function(complaint) {

        let statusClass = "";

        if (complaint.status === "Pending") {
            statusClass = "pending";
        }

        if (complaint.status === "In Progress") {
            statusClass = "progress";
        }

        if (complaint.status === "Resolved") {
            statusClass = "resolved";
        }


        const card = document.createElement("div");

        card.className = "complaint-card";

        card.innerHTML = `

            <h3>${complaint.category}</h3>

            <p>
                <strong>Room:</strong>
                ${complaint.room}
            </p>

            <p>
                <strong>Priority:</strong>
                ${complaint.priority}
            </p>

            <p>
                <strong>Date:</strong>
                ${complaint.date}
            </p>

            <p>
                <strong>Status:</strong>

                <span class="status ${statusClass}">
                    ${complaint.status}
                </span>

            </p>

            <div class="card-buttons">

                <button
                    class="view-btn"
                    onclick="viewComplaint(${complaint.id})">
                    View Details
                </button>

                <button
                    class="cancel-btn"
                    onclick="cancelComplaint(${complaint.id})">
                    Cancel
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteComplaint(${complaint.id})">
                    Delete
                </button>

            </div>
        `;

        complaintList.appendChild(card);

    });

}


// View Complaint
function viewComplaint(id) {

    const complaint = complaints.find(function(item) {
        return item.id === id;
    });

    if (!complaint) {
        return;
    }

    const details = document.getElementById("details");
    const detailsBox = document.getElementById("detailsBox");

    details.innerHTML = `

        <p>
            <strong>Resident Name:</strong>
            ${complaint.name}
        </p>

        <p>
            <strong>Room / Flat:</strong>
            ${complaint.room}
        </p>

        <p>
            <strong>Contact:</strong>
            ${complaint.contact}
        </p>

        <p>
            <strong>Category:</strong>
            ${complaint.category}
        </p>

        <p>
            <strong>Priority:</strong>
            ${complaint.priority}
        </p>

        <p>
            <strong>Description:</strong>
            ${complaint.description}
        </p>

        <p>
            <strong>Additional Information:</strong>
            ${complaint.additional || "None"}
        </p>

        <p>
            <strong>Date:</strong>
            ${complaint.date}
        </p>

        <p>
            <strong>Status:</strong>
            ${complaint.status}
        </p>

    `;

    detailsBox.style.display = "block";
}


// Delete Complaint
function deleteComplaint(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this complaint?");

    if (!confirmDelete) {
        return;
    }

    complaints = complaints.filter(function(complaint) {
        return complaint.id !== id;
    });

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    displayComplaints();

}


// Cancel Complaint
function cancelComplaint(id) {

    const complaint = complaints.find(function(item) {
        return item.id === id;
    });

    if (!complaint) {
        return;
    }

    if (complaint.status === "Resolved") {

        alert("Resolved complaints cannot be cancelled.");

        return;
    }

    complaint.status = "Cancelled";

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    displayComplaints();

}


// Close Details
document.getElementById("closeDetails").onclick = function() {

    document.getElementById("detailsBox").style.display = "none";

};


// Search
search.addEventListener("input", function() {

    displayComplaints();

});


// Filter
filter.addEventListener("change", function() {

    displayComplaints();

});


// Initial display
displayComplaints();