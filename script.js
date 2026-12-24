
// Backend Base URL
const API_BASE_URL = "http://localhost:5000/api";

// Run automatically when page opens
document.addEventListener("DOMContentLoaded", () => {
    loadTodayOPD();
});

// 1. Switch Between Patient View, Admin Login & Admin Panel
function switchDynamicPage(pageName) {
    const pagePatient = document.getElementById("page-patient");
    const pageLogin = document.getElementById("page-login");
    const pageAdmin = document.getElementById("page-admin");

    const btnPatient = document.getElementById("btn-patient");
    const btnAdmin = document.getElementById("btn-admin");

    pagePatient.classList.add("hidden");
    pageLogin.classList.add("hidden");
    pageAdmin.classList.add("hidden");

    btnPatient.classList.remove("active");
    btnAdmin.classList.remove("active");

    if (pageName === "patient") {
        pagePatient.classList.remove("hidden");
        btnPatient.classList.add("active");
        loadTodayOPD();
    } else if (pageName === "login") {
        pageLogin.classList.remove("hidden");
        btnAdmin.classList.add("active");
    } else if (pageName === "admin") {
        pageAdmin.classList.remove("hidden");
        btnAdmin.classList.add("active");
        loadAdminDoctorsList();
    }
}

// 2. Load OPD Doctors for Patient View (Today or Selected Day)
async function loadTodayOPD() {
    const daySelector = document.getElementById("daySelector");
    const currentDayText = document.getElementById("currentDayText");
    const tableBody = document.getElementById("opdTableBody");

    const selectedDay = daySelector ? daySelector.value : "Today";
    currentDayText.innerText = "Loading live OPD schedule...";
    tableBody.innerHTML = "";

    try {
        const response = await fetch(`${API_BASE_URL}/dhq-opd?day=${encodeURIComponent(selectedDay)}`);
        const data = await response.json();

        currentDayText.innerText = `Showing OPD Duty Roster for: ${data.day}`;

        if (!data.doctors || data.doctors.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:20px;">No OPD doctors scheduled for ${data.day}.</td></tr>`;
            return;
        }

        data.doctors.forEach(doc => {
            tableBody.innerHTML += `
                <tr>
                    <td><strong>${doc.doctorName}</strong></td>
                    <td>${doc.specialization}</td>
                    <td>${doc.roomNumber}</td>
                    <td><span class="status-badge">${doc.status}</span></td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error loading OPD:", error);
        currentDayText.innerText = "⚠️ Backend server se connection nahi ho saka (Port 5000 check karein).";
    }
}

// 3. Handle Admin Login Form
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const username = document.getElementById("loginUser").value.trim();
        const password = document.getElementById("loginPass").value.trim();

        try {
            const response = await fetch(`${API_BASE_URL}/admin/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();

            if (response.ok && data.success) {
                loginForm.reset();
                switchDynamicPage("admin");
            } else {
                alert(data.message || "Invalid username or password!");
            }
        } catch (error) {
            alert("Server error! Make sure backend is running on Port 5000.");
        }
    });
}

// 4. Handle Add New Doctor Form
const doctorForm = document.getElementById("doctorForm");
if (doctorForm) {
    doctorForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const doctorName = document.getElementById("docName").value.trim();
        const specialization = document.getElementById("docSpecialization").value;
        const roomNumber = document.getElementById("docRoom").value.trim();

        const checkedBoxes = document.querySelectorAll('input[name="days"]:checked');
        const opdDays = Array.from(checkedBoxes).map(cb => cb.value);

        if (opdDays.length === 0) {
            alert("Please select at least one OPD day!");
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/admin/add-doctor`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ doctorName, specialization, roomNumber, opdDays, status: "Available" })
            });
            const data = await response.json();

            if (response.ok && data.success) {
                alert("Doctor added successfully!");
                doctorForm.reset();
                loadAdminDoctorsList();
            } else {
                alert(data.message || "Failed to add doctor.");
            }
        } catch (error) {
            alert("Error adding doctor to database.");
        }
    });
}

// 5. Fetch all doctors for the Admin Management Table
async function loadAdminDoctorsList() {
    const tableBody = document.getElementById('adminDoctorsTable');
    if (!tableBody) return;

    tableBody.innerHTML = "<tr><td colspan='4' style='text-align:center; padding:20px;'>Loading roster records...</td></tr>";

    try {
        const response = await fetch(`${API_BASE_URL}/admin/doctors`);
        if (!response.ok) throw new Error("Failed to fetch doctors");
        const doctors = await response.json();

        tableBody.innerHTML = "";

        if (!doctors || doctors.length === 0) {
            tableBody.innerHTML = "<tr><td colspan='4' style='text-align:center; padding:20px;'>No doctors found in database.</td></tr>";
            return;
        }

        doctors.forEach(doc => {
            const daysList = Array.isArray(doc.opdDays) ? doc.opdDays.join(', ') : (doc.opdDays || 'N/A');
            tableBody.innerHTML += `
                <tr>
                    <td>
                        <strong>${doc.doctorName}</strong><br>
                        <small style="color:#666;">${doc.specialization} (${doc.roomNumber})</small>
                    </td>
                    <td>${daysList}</td>
                    <td>
                        <select onchange="updateDoctorStatus('${doc._id}', this.value)" style="padding:5px; border-radius:4px;">
                            <option value="Available" ${doc.status === 'Available' ? 'selected' : ''}>Available</option>
                            <option value="On Leave" ${doc.status === 'On Leave' ? 'selected' : ''}>On Leave</option>
                            <option value="OT Day" ${doc.status === 'OT Day' ? 'selected' : ''}>OT Day</option>
                            <option value="No OPD Today" ${doc.status === 'No OPD Today' ? 'selected' : ''}>No OPD Today</option>
                        </select>
                    </td>
                    <td>
                        <button onclick="deleteDoctor('${doc._id}')" style="background:#fee2e2; color:#dc2626; border:none; padding:6px 10px; border-radius:4px; cursor:pointer; font-weight:bold;">Delete</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error loading admin doctors list:", error);
        tableBody.innerHTML = "<tr><td colspan='4' style='text-align:center; padding:20px; color:#dc2626;'>Failed to load records.</td></tr>";
    }
}

// 6. Update Doctor Daily Status
async function updateDoctorStatus(doctorId, newStatus) {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/update-status/${doctorId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        const data = await response.json();
        if (response.ok && data.success) {
            alert("Doctor status updated successfully!");
        } else {
            alert("Failed to update status.");
        }
    } catch (error) {
        console.error("Error updating status:", error);
    }
}

// 7. Delete Doctor from Registry
async function deleteDoctor(doctorId) {
    if (!confirm("Are you sure you want to remove this doctor from the OPD roster?")) return;

    try {
        const response = await fetch(`${API_BASE_URL}/admin/delete-doctor/${doctorId}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        if (response.ok && data.success) {
            alert("Doctor removed successfully!");
            loadAdminDoctorsList();
        } else {
            alert("Failed to delete doctor.");
        }
    } catch (error) {
        console.error("Error deleting doctor:", error);
    }
}
