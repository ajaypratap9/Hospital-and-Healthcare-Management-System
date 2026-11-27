var nextPatientId = 4504;
var nextApptId = 1003;
var nextDoctorRoom = 401;

window.onload = function () {
    highlightActiveNav();
    updateClock();
    setInterval(updateClock, 1000);
};

function highlightActiveNav() {
    var path = window.location.pathname;
    var currentPage = path.substring(path.lastIndexOf("/") + 1);

    if (currentPage === "") {
        currentPage = "index.html";
    }

    var links = document.querySelectorAll(".sidebar a");
    for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute("href") === currentPage) {
            links[i].className = "active";
        }
    }
}

function updateClock() {
    var clockEl = document.getElementById("liveClock");
    if (clockEl) {
        var now = new Date();
        clockEl.textContent = "Live Date & Time: " + now.toDateString() + " | " + now.toLocaleTimeString();
    }
}

function confirmLogout() {
    return confirm("Are you sure you want to logout?");
}

function handleLogin() {
    var username = document.getElementById("loginUsername").value.trim();
    var password = document.getElementById("loginPassword").value.trim();
    var role = document.getElementById("loginRole").value;

    if (username === "" || password === "") {
        alert("Please enter both Employee ID and Password.");
        return false;
    }

    if (password.length < 4) {
        alert("Password must be at least 4 characters long.");
        return false;
    }

    alert("Login Successful!\nWelcome, " + username + " (" + role + ").");
    window.location.href = "index.html";
    return false;
}

function forgotPassword() {
    var empId = prompt("Enter your Employee ID / Username to reset password:");
    if (empId !== null && empId.trim() !== "") {
        alert("Password reset request sent to IT Desk for Employee ID: " + empId.trim());
    }
}

function contactSupport() {
    alert("Hospital IT Support Desk\nEmail: support@glahospital.com\nHelpline: +91-98765-43210");
}

function changeBeds(change) {
    var bedsEl = document.getElementById("statBeds");
    var currentBeds = parseInt(bedsEl.textContent, 10);
    var updatedBeds = currentBeds + change;

    if (updatedBeds < 0) {
        alert("No beds are currently available!");
        return;
    }

    bedsEl.textContent = updatedBeds;

    var logBody = document.getElementById("activityLogBody");
    var newRow = logBody.insertRow(0);
    var now = new Date();

    var actionText = (change < 0)
        ? "Patient Admitted (1 Bed Occupied)"
        : "Patient Discharged (1 Bed Freed)";

    newRow.insertCell(0).textContent = "Today, " + now.toLocaleTimeString();
    newRow.insertCell(1).textContent = actionText;
    newRow.insertCell(2).textContent = "Admissions";
    newRow.insertCell(3).textContent = "Admin";
}

function generateReport() {
    var output = document.getElementById("dashboardOutput");
    var patients = document.getElementById("statPatients").textContent;
    var beds = document.getElementById("statBeds").textContent;
    var doctors = document.getElementById("statDoctors").textContent;
    var appts = document.getElementById("statAppts").textContent;
    var today = new Date().toDateString();

    output.innerHTML =
        "<h3>Daily Hospital Summary Report (" + today + ")</h3>" +
        "<p><strong>Total Patients:</strong> " + patients + "</p>" +
        "<p><strong>Available Beds:</strong> " + beds + "</p>" +
        "<p><strong>Doctors on Duty:</strong> " + doctors + "</p>" +
        "<p><strong>Today's Appointments:</strong> " + appts + "</p>" +
        '<button type="button" class="btn btn-secondary" style="padding: 6px 12px; font-size: 13px;" onclick="hideDashboardOutput()">Close</button>';

    output.style.display = "block";
}

function showEmergencyContacts() {
    var output = document.getElementById("dashboardOutput");

    output.innerHTML =
        "<h3>Hospital Emergency Contacts</h3>" +
        "<p><strong>Ambulance Helpline:</strong> 108</p>" +
        "<p><strong>Emergency / ICU Desk:</strong> Ext. 101 (+91-98100-00101)</p>" +
        "<p><strong>Blood Bank:</strong> Ext. 204 (+91-98100-00204)</p>" +
        "<p><strong>Hospital Security:</strong> Ext. 300</p>" +
        '<button type="button" class="btn btn-secondary" style="padding: 6px 12px; font-size: 13px;" onclick="hideDashboardOutput()">Close</button>';

    output.style.display = "block";
}

function hideDashboardOutput() {
    document.getElementById("dashboardOutput").style.display = "none";
}

function updatePatientCount() {
    var tbody = document.getElementById("patientTableBody");
    var countEl = document.getElementById("patientCount");
    if (tbody && countEl) {
        countEl.textContent = tbody.rows.length;
    }
}

function addPatient() {
    var name = document.getElementById("pname").value.trim();
    var ageText = document.getElementById("page").value.trim();
    var gender = document.getElementById("pgender").value;
    var bloodGroup = document.getElementById("pblood").value.trim();
    var contact = document.getElementById("pcontact").value.trim();

    var age = parseInt(ageText, 10);
    if (name === "") {
        alert("Please enter the patient's full name.");
        return false;
    }
    if (isNaN(age) || age <= 0 || age > 120) {
        alert("Please enter a valid age between 1 and 120.");
        return false;
    }

    if (bloodGroup === "") {
        bloodGroup = "N/A";
    }
    if (contact === "") {
        contact = "N/A";
    }

    var shortGender = "O";
    if (gender === "Male") {
        shortGender = "M";
    } else if (gender === "Female") {
        shortGender = "F";
    }

    var patientId = "P-" + nextPatientId;
    nextPatientId = nextPatientId + 1;

    var tbody = document.getElementById("patientTableBody");
    var row = tbody.insertRow();

    row.insertCell(0).textContent = patientId;
    row.insertCell(1).textContent = name;
    row.insertCell(2).textContent = age + " / " + shortGender;
    row.insertCell(3).textContent = bloodGroup;
    row.insertCell(4).textContent = contact;
    row.insertCell(5).textContent = "OPD";

    var actionCell = row.insertCell(6);
    var viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn";
    viewBtn.style.padding = "5px 10px";
    viewBtn.style.fontSize = "12px";
    viewBtn.style.marginRight = "5px";
    viewBtn.textContent = "View";
    viewBtn.onclick = function () {
        viewPatient(this);
    };

    var deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger";
    deleteBtn.style.padding = "5px 10px";
    deleteBtn.style.fontSize = "12px";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function () {
        deletePatient(this);
    };

    actionCell.appendChild(viewBtn);
    actionCell.appendChild(deleteBtn);

    updatePatientCount();
    document.getElementById("addPatientForm").reset();
    alert("Patient registered successfully!\nAssigned ID: " + patientId);
    return false;
}

function viewPatient(btn) {
    var row = btn.parentNode.parentNode;
    var details =
        "Patient Details\n" +
        "--------------------\n" +
        "Patient ID: " + row.cells[0].textContent + "\n" +
        "Full Name: " + row.cells[1].textContent + "\n" +
        "Age / Gender: " + row.cells[2].textContent + "\n" +
        "Blood Group: " + row.cells[3].textContent + "\n" +
        "Contact: " + row.cells[4].textContent + "\n" +
        "Status: " + row.cells[5].textContent;

    alert(details);
}

function deletePatient(btn) {
    var row = btn.parentNode.parentNode;
    var name = row.cells[1].textContent;

    if (confirm("Are you sure you want to remove " + name + " from the list?")) {
        row.parentNode.removeChild(row);
        updatePatientCount();
    }
}

function searchPatients() {
    var filter = document.getElementById("patientSearch").value.toLowerCase();
    var tbody = document.getElementById("patientTableBody");
    var rows = tbody.getElementsByTagName("tr");

    for (var i = 0; i < rows.length; i++) {
        var rowText = rows[i].textContent.toLowerCase();
        if (rowText.indexOf(filter) > -1) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

function viewDoctorSchedule(name, dept, room) {
    alert(
        "Doctor Schedule\n" +
        "--------------------\n" +
        "Name: " + name + "\n" +
        "Specialization: " + dept + "\n" +
        "Room Number: " + room + "\n" +
        "OPD Timings: Mon - Sat (09:00 AM - 02:00 PM)\n" +
        "Status: Available Today"
    );
}

function addDoctor() {
    var name = document.getElementById("dname").value.trim();
    var spec = document.getElementById("dspec").value.trim();
    var contact = document.getElementById("dcontact").value.trim();

    if (name === "" || spec === "") {
        alert("Please enter both Doctor Name and Specialization.");
        return false;
    }

    var room = String(nextDoctorRoom);
    nextDoctorRoom = nextDoctorRoom + 1;

    var card = document.createElement("div");
    card.className = "stat-box";
    card.style.width = "30%";

    var avatar = document.createElement("div");
    avatar.className = "doctor-avatar-placeholder";
    avatar.textContent = "DR";

    var heading = document.createElement("h3");
    heading.textContent = name;

    var specPara = document.createElement("p");
    specPara.style.color = "#555555";
    specPara.style.margin = "0";
    specPara.textContent = spec;

    var roomPara = document.createElement("p");
    var roomStrong = document.createElement("strong");
    roomStrong.textContent = "Room: " + room + (contact !== "" ? " | " + contact : "");
    roomPara.appendChild(roomStrong);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.style.padding = "5px 10px";
    btn.style.fontSize = "12px";
    btn.textContent = "View Schedule";
    btn.onclick = function () {
        viewDoctorSchedule(name, spec, room);
    };

    card.appendChild(avatar);
    card.appendChild(heading);
    card.appendChild(specPara);
    card.appendChild(roomPara);
    card.appendChild(btn);

    document.getElementById("doctorsGrid").appendChild(card);
    document.getElementById("addDoctorForm").reset();
    alert(name + " (" + spec + ") added to Room " + room + "!");
    return false;
}

function filterDoctors() {
    var filter = document.getElementById("doctorSearch").value.toLowerCase();
    var grid = document.getElementById("doctorsGrid");
    var cards = grid.getElementsByClassName("stat-box");

    for (var i = 0; i < cards.length; i++) {
        var cardText = cards[i].textContent.toLowerCase();
        if (cardText.indexOf(filter) > -1) {
            cards[i].style.display = "inline-block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function markComplete(btn) {
    var row = btn.parentNode.parentNode;
    var statusCell = row.cells[5];

    statusCell.textContent = "Completed";
    statusCell.style.color = "green";
    statusCell.style.fontWeight = "bold";

    btn.textContent = "View Notes";
    btn.onclick = function () {
        viewNotes(this);
    };

    alert("Appointment " + row.cells[0].textContent + " marked as Completed!");
}

function viewNotes(btn) {
    var row = btn.parentNode.parentNode;
    var notes = row.getAttribute("data-notes");
    if (!notes) {
        notes = "Routine consultation completed.";
    }

    alert(
        "Appointment Notes\n" +
        "--------------------\n" +
        "Appt ID: " + row.cells[0].textContent + "\n" +
        "Patient: " + row.cells[1].textContent + "\n" +
        "Department: " + row.cells[2].textContent + "\n" +
        "Doctor: " + row.cells[3].textContent + "\n" +
        "Time Slot: " + row.cells[4].textContent + "\n" +
        "Status: " + row.cells[5].textContent + "\n" +
        "Notes: " + notes
    );
}

function cancelAppointment(btn) {
    var row = btn.parentNode.parentNode;
    var apptId = row.cells[0].textContent;
    var patientName = row.cells[1].textContent;

    if (confirm("Cancel appointment " + apptId + " for " + patientName + "?")) {
        row.parentNode.removeChild(row);
    }
}

function bookAppointment() {
    var pname = document.getElementById("apname").value.trim();
    var dept = document.getElementById("adept").value;
    var doc = document.getElementById("adoc").value;
    var timeSlot = document.getElementById("atimeslot").value.trim();
    var reason = document.getElementById("areason").value.trim();

    if (pname === "" || timeSlot === "") {
        alert("Please enter both Patient Name and Date & Time Slot.");
        return false;
    }

    var apptId = "A-" + nextApptId;
    nextApptId = nextApptId + 1;

    var tbody = document.getElementById("apptTableBody");
    var row = tbody.insertRow();
    row.setAttribute("data-notes", reason !== "" ? reason : "No symptoms described.");

    row.insertCell(0).textContent = apptId;
    row.insertCell(1).textContent = pname;
    row.insertCell(2).textContent = dept;
    row.insertCell(3).textContent = doc;
    row.insertCell(4).textContent = timeSlot;

    var statusCell = row.insertCell(5);
    statusCell.textContent = "Waiting";
    statusCell.style.color = "orange";
    statusCell.style.fontWeight = "bold";

    var actionCell = row.insertCell(6);
    var completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "btn";
    completeBtn.style.padding = "5px 10px";
    completeBtn.style.fontSize = "12px";
    completeBtn.style.marginRight = "5px";
    completeBtn.textContent = "Mark Complete";
    completeBtn.onclick = function () {
        markComplete(this);
    };

    var cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-danger";
    cancelBtn.style.padding = "5px 10px";
    cancelBtn.style.fontSize = "12px";
    cancelBtn.textContent = "Cancel";
    cancelBtn.onclick = function () {
        cancelAppointment(this);
    };

    actionCell.appendChild(completeBtn);
    actionCell.appendChild(cancelBtn);

    document.getElementById("bookApptForm").reset();
    alert("Appointment " + apptId + " scheduled for " + pname + "!");
    return false;
}

function searchAppointments() {
    var filter = document.getElementById("apptSearch").value.toLowerCase();
    var tbody = document.getElementById("apptTableBody");
    var rows = tbody.getElementsByTagName("tr");

    for (var i = 0; i < rows.length; i++) {
        var rowText = rows[i].textContent.toLowerCase();
        if (rowText.indexOf(filter) > -1) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

function toggleProfileStatus() {
    var badge = document.getElementById("profileStatusBadge");
    if (badge.textContent.indexOf("Online") > -1) {
        badge.textContent = "Status: On Break / Away";
        badge.style.backgroundColor = "#fff3cd";
    } else {
        badge.textContent = "Status: Online / Active";
        badge.style.backgroundColor = "#eeeeee";
    }
}

function toggleEditProfile() {
    var editSec = document.getElementById("editProfileSection");
    var passSec = document.getElementById("changePasswordSection");

    passSec.style.display = "none";

    if (editSec.style.display === "none") {
        document.getElementById("editName").value = document.getElementById("profileFullName").textContent;
        document.getElementById("editEmail").value = document.getElementById("profileEmail").textContent;
        document.getElementById("editPhone").value = document.getElementById("profilePhone").textContent;
        editSec.style.display = "block";
    } else {
        editSec.style.display = "none";
    }
}

function saveProfileChanges() {
    var newName = document.getElementById("editName").value.trim();
    var newEmail = document.getElementById("editEmail").value.trim();
    var newPhone = document.getElementById("editPhone").value.trim();

    if (newName === "" || newEmail === "" || newPhone === "") {
        alert("All profile fields are required.");
        return false;
    }

    if (newEmail.indexOf("@") === -1) {
        alert("Please enter a valid email address.");
        return false;
    }

    document.getElementById("profileDisplayName").textContent = newName;
    document.getElementById("profileFullName").textContent = newName;
    document.getElementById("profileEmail").textContent = newEmail;
    document.getElementById("profilePhone").textContent = newPhone;

    document.getElementById("editProfileSection").style.display = "none";
    alert("Profile updated successfully!");
    return false;
}

function toggleChangePassword() {
    var editSec = document.getElementById("editProfileSection");
    var passSec = document.getElementById("changePasswordSection");

    editSec.style.display = "none";

    if (passSec.style.display === "none") {
        passSec.style.display = "block";
    } else {
        passSec.style.display = "none";
    }
}

function savePasswordChange() {
    var oldPass = document.getElementById("oldPass").value.trim();
    var newPass = document.getElementById("newPass").value.trim();
    var confirmPass = document.getElementById("confirmPass").value.trim();

    if (oldPass === "" || newPass === "" || confirmPass === "") {
        alert("Please fill in all password fields.");
        return false;
    }

    if (newPass.length < 4) {
        alert("New password must be at least 4 characters long.");
        return false;
    }

    if (newPass !== confirmPass) {
        alert("New password and Confirm password do not match!");
        return false;
    }

    document.getElementById("changePasswordForm").reset();
    document.getElementById("changePasswordSection").style.display = "none";
    alert("Password changed successfully!");
    return false;
}
