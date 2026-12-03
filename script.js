var nextPatientId = 4504;
var nextApptId = 1003;
var nextDoctorRoom = 401;
var currentPatientStatusFilter = "all";

window.addEventListener("DOMContentLoaded", function () {
    highlightActiveNav();
    updateClock();
    setInterval(updateClock, 1000);
    updatePatientCount();
});

function highlightActiveNav() {
    var path = window.location.pathname;
    var currentPage = path.substring(path.lastIndexOf("/") + 1) || "index.html";
    var links = document.querySelectorAll(".sidebar-nav a");

    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute("href");
        if (href === currentPage || href.replace(".html", "") === currentPage) {
            links[i].classList.add("active");
        }
    }
}

function toggleSidebar() {
    var sidebar = document.getElementById("appSidebar");
    var overlay = document.getElementById("sidebarOverlay");
    if (sidebar) sidebar.classList.toggle("open");
    if (overlay) overlay.classList.toggle("open");
}

function closeSidebar() {
    var sidebar = document.getElementById("appSidebar");
    var overlay = document.getElementById("sidebarOverlay");
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("open");
}

function toggleLandingNav() {
    var drawer = document.getElementById("mobileNavDrawer");
    if (drawer) drawer.classList.toggle("open");
}

function updateClock() {
    var clockEl = document.getElementById("liveClock");
    if (clockEl) {
        var now = new Date();
        clockEl.textContent = now.toDateString() + " · " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
}

function ensureToastContainer() {
    var container = document.getElementById("toastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
    }
    return container;
}

function showToast(message) {
    var container = ensureToastContainer();
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg><span></span>';
    toast.querySelector("span").textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3200);
}

function openInfoModal(title, rows) {
    var backdrop = document.getElementById("infoModalBackdrop");
    if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "infoModalBackdrop";
        backdrop.className = "modal-backdrop";
        backdrop.innerHTML =
            '<div class="modal-card" role="dialog" aria-modal="true">' +
            '  <div class="modal-head">' +
            '    <h3 id="infoModalTitle"></h3>' +
            '    <button type="button" class="btn btn-secondary btn-sm" onclick="closeInfoModal()">Close</button>' +
            "  </div>" +
            '  <div class="modal-body" id="infoModalBody"></div>' +
            "</div>";
        backdrop.addEventListener("click", function (e) {
            if (e.target === backdrop) closeInfoModal();
        });
        document.body.appendChild(backdrop);
    }

    document.getElementById("infoModalTitle").textContent = title;
    var bodyEl = document.getElementById("infoModalBody");
    bodyEl.innerHTML = "";

    for (var i = 0; i < rows.length; i++) {
        var rowEl = document.createElement("div");
        rowEl.className = "modal-row";
        var labelSpan = document.createElement("span");
        labelSpan.textContent = rows[i].label;
        var valStrong = document.createElement("strong");
        valStrong.textContent = rows[i].value;
        rowEl.appendChild(labelSpan);
        rowEl.appendChild(valStrong);
        bodyEl.appendChild(rowEl);
    }

    backdrop.classList.add("open");
}

function closeInfoModal() {
    var backdrop = document.getElementById("infoModalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
}

function subscribeNewsletter() {
    var emailInput = document.getElementById("newsletterEmail");
    if (!emailInput) return false;

    var email = emailInput.value.trim();
    if (email === "" || email.indexOf("@") === -1) {
        showToast("Please enter a valid email address.");
        return false;
    }

    emailInput.value = "";
    showToast("Subscribed to MediCare updates.");
    return false;
}

function confirmLogout() {
    return confirm("Are you sure you want to logout?");
}

function handleLogin() {
    var username = document.getElementById("loginUsername").value.trim();
    var password = document.getElementById("loginPassword").value.trim();
    var role = document.getElementById("loginRole").value;

    if (username === "" || password === "") {
        showToast("Please enter Employee ID and Password.");
        return false;
    }

    if (password.length < 4) {
        showToast("Password must be at least 4 characters.");
        return false;
    }

    showToast("Signed in as " + username + " (" + role + ").");
    setTimeout(function () {
        window.location.href = "dashboard.html";
    }, 450);
    return false;
}

function forgotPassword() {
    var empId = prompt("Enter your Employee ID to reset password:");
    if (empId !== null && empId.trim() !== "") {
        showToast("Reset request sent for " + empId.trim());
    }
}

function contactSupport() {
    openInfoModal("IT Support Desk", [
        { label: "Email", value: "support@glahospital.com" },
        { label: "Helpline", value: "+91-98765-43210" },
        { label: "Hours", value: "24/7 On-Call" }
    ]);
}

function changeBeds(change) {
    var bedsEl = document.getElementById("statBeds");
    if (!bedsEl) return;

    var updated = parseInt(bedsEl.textContent, 10) + change;
    if (updated < 0) {
        showToast("No beds available.");
        return;
    }

    bedsEl.textContent = updated;
    var logBody = document.getElementById("activityLogBody");
    if (logBody) {
        var row = logBody.insertRow(0);
        var now = new Date();
        row.insertCell(0).textContent = "Today, " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        row.insertCell(1).textContent = change < 0 ? "Patient Admitted (1 Bed Occupied)" : "Patient Discharged (1 Bed Freed)";
        row.insertCell(2).innerHTML = '<span class="badge badge-blue">Admissions</span>';
        row.insertCell(3).textContent = "Admin";
    }

    showToast(change < 0 ? "Bed allocated." : "Bed released.");
}

function generateReport() {
    var output = document.getElementById("dashboardOutput");
    if (!output) return;

    var patients = document.getElementById("statPatients").textContent;
    var beds = document.getElementById("statBeds").textContent;
    var doctors = document.getElementById("statDoctors").textContent;
    var appts = document.getElementById("statAppts").textContent;

    output.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:12px;">' +
        '  <h3 style="margin:0; font-size:16px;">Daily Summary Report</h3>' +
        '  <button type="button" class="btn btn-secondary btn-sm" onclick="hideDashboardOutput()">Close</button>' +
        "</div>" +
        '<div class="form-grid">' +
        '  <div class="modal-row"><span>Total Patients</span><strong>' + patients + "</strong></div>" +
        '  <div class="modal-row"><span>Available Beds</span><strong>' + beds + "</strong></div>" +
        '  <div class="modal-row"><span>Doctors on Duty</span><strong>' + doctors + "</strong></div>" +
        '  <div class="modal-row"><span>Appointments</span><strong>' + appts + "</strong></div>" +
        "</div>";

    output.style.display = "block";
}

function showEmergencyContacts() {
    var output = document.getElementById("dashboardOutput");
    if (!output) return;

    output.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:12px;">' +
        '  <h3 style="margin:0; font-size:16px;">Emergency Contacts</h3>' +
        '  <button type="button" class="btn btn-secondary btn-sm" onclick="hideDashboardOutput()">Close</button>' +
        "</div>" +
        '<div class="form-grid">' +
        '  <div class="modal-row"><span>Ambulance</span><strong>108</strong></div>' +
        '  <div class="modal-row"><span>ICU Desk</span><strong>Ext. 101 (+91-98100-00101)</strong></div>' +
        '  <div class="modal-row"><span>Blood Bank</span><strong>Ext. 204 (+91-98100-00204)</strong></div>' +
        '  <div class="modal-row"><span>Security</span><strong>Ext. 300</strong></div>' +
        "</div>";

    output.style.display = "block";
}

function hideDashboardOutput() {
    var output = document.getElementById("dashboardOutput");
    if (output) output.style.display = "none";
}

function updatePatientCount() {
    var tbody = document.getElementById("patientTableBody");
    var countEl = document.getElementById("patientCount");
    if (tbody && countEl) countEl.textContent = tbody.rows.length;
}

function addPatient() {
    var name = document.getElementById("pname").value.trim();
    var age = parseInt(document.getElementById("page").value.trim(), 10);
    var gender = document.getElementById("pgender").value;
    var bloodGroup = document.getElementById("pblood").value.trim() || "N/A";
    var contact = document.getElementById("pcontact").value.trim() || "N/A";

    if (name === "") {
        showToast("Enter patient full name.");
        return false;
    }
    if (isNaN(age) || age <= 0 || age > 120) {
        showToast("Enter a valid age (1-120).");
        return false;
    }

    var shortGender = gender === "Male" ? "M" : gender === "Female" ? "F" : "O";
    var patientId = "P-" + nextPatientId++;

    var tbody = document.getElementById("patientTableBody");
    var row = tbody.insertRow(0);
    row.setAttribute("data-status", "opd");

    var idCell = row.insertCell(0);
    idCell.className = "td-mono";
    idCell.textContent = patientId;
    row.insertCell(1).textContent = name;
    row.insertCell(2).textContent = age + " / " + shortGender;
    row.insertCell(3).innerHTML = '<span class="badge"></span>';
    row.cells[3].querySelector("span").textContent = bloodGroup;
    row.insertCell(4).textContent = contact;
    row.insertCell(5).innerHTML = '<span class="badge badge-amber">OPD</span>';

    var actions = document.createElement("div");
    actions.className = "table-actions";

    var viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-sm";
    viewBtn.textContent = "View";
    viewBtn.onclick = function () { viewPatient(this); };

    var deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger btn-sm";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function () { deletePatient(this); };

    actions.appendChild(viewBtn);
    actions.appendChild(deleteBtn);
    row.insertCell(6).appendChild(actions);

    updatePatientCount();
    document.getElementById("addPatientForm").reset();
    showToast("Patient " + patientId + " registered.");
    return false;
}

function viewPatient(btn) {
    var row = btn.closest("tr");
    openInfoModal("Patient Details", [
        { label: "Patient ID", value: row.cells[0].textContent.trim() },
        { label: "Full Name", value: row.cells[1].textContent.trim() },
        { label: "Age / Gender", value: row.cells[2].textContent.trim() },
        { label: "Blood Group", value: row.cells[3].textContent.trim() },
        { label: "Contact", value: row.cells[4].textContent.trim() },
        { label: "Status", value: row.cells[5].textContent.trim() }
    ]);
}

function deletePatient(btn) {
    var row = btn.closest("tr");
    var name = row.cells[1].textContent.trim();
    if (confirm("Remove " + name + " from registry?")) {
        row.parentNode.removeChild(row);
        updatePatientCount();
        showToast(name + " removed.");
    }
}

function filterPatientsByStatus(status, pillBtn) {
    currentPatientStatusFilter = status;
    var pills = document.querySelectorAll(".filter-pill");
    for (var i = 0; i < pills.length; i++) pills[i].classList.remove("active");
    if (pillBtn) pillBtn.classList.add("active");
    searchPatients();
}

function searchPatients() {
    var searchEl = document.getElementById("patientSearch");
    var filter = searchEl ? searchEl.value.toLowerCase() : "";
    var tbody = document.getElementById("patientTableBody");
    if (!tbody) return;

    var rows = tbody.getElementsByTagName("tr");
    for (var i = 0; i < rows.length; i++) {
        var textMatch = rows[i].textContent.toLowerCase().indexOf(filter) > -1;
        var rowStatus = (rows[i].getAttribute("data-status") || "").toLowerCase();
        var statusMatch = currentPatientStatusFilter === "all" || rowStatus === currentPatientStatusFilter;
        rows[i].style.display = textMatch && statusMatch ? "" : "none";
    }
}

function viewDoctorSchedule(name, dept, room) {
    openInfoModal("Doctor Schedule", [
        { label: "Doctor", value: name },
        { label: "Department", value: dept },
        { label: "Room", value: room },
        { label: "OPD Hours", value: "Mon - Sat, 09:00 AM - 02:00 PM" },
        { label: "Status", value: "Available" }
    ]);
}

function addDoctor() {
    var name = document.getElementById("dname").value.trim();
    var spec = document.getElementById("dspec").value.trim();
    var contact = document.getElementById("dcontact").value.trim();

    if (name === "" || spec === "") {
        showToast("Enter doctor name and specialty.");
        return false;
    }

    var room = String(nextDoctorRoom++);
    var initials = name.replace(/^dr\.?\s*/i, "").split(/\s+/).slice(0, 2).map(function (w) {
        return w.charAt(0).toUpperCase();
    }).join("") || "DR";

    var card = document.createElement("div");
    card.className = "doctor-card";
    card.innerHTML =
        '<div class="doctor-head">' +
        '  <div class="doctor-initials"></div>' +
        '  <div>' +
        '    <h3 style="font-size:17px; margin-bottom:4px;"></h3>' +
        '    <span class="badge"></span>' +
        "  </div>" +
        "</div>" +
        '<div class="doctor-meta">' +
        '  <div class="doctor-meta-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg><span class="doc-room"></span></div>' +
        '  <div class="doctor-meta-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><span>Mon-Sat · 09:00 AM - 02:00 PM</span></div>' +
        "</div>" +
        '<div class="doctor-foot">' +
        '  <span class="badge badge-green"><span class="dot"></span>On Duty</span>' +
        '  <button type="button" class="btn btn-sm">Schedule</button>' +
        "</div>";

    card.querySelector(".doctor-initials").textContent = initials;
    card.querySelector("h3").textContent = name;
    card.querySelector(".badge").textContent = spec;
    card.querySelector(".doc-room").textContent = "Room " + room + (contact ? " · " + contact : "");
    card.querySelector("button").onclick = function () { viewDoctorSchedule(name, spec, room); };

    document.getElementById("doctorsGrid").appendChild(card);
    document.getElementById("addDoctorForm").reset();
    showToast(name + " added to Room " + room + ".");
    return false;
}

function filterDoctors() {
    var filter = document.getElementById("doctorSearch").value.toLowerCase();
    var cards = document.getElementById("doctorsGrid").getElementsByClassName("doctor-card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].style.display = cards[i].textContent.toLowerCase().indexOf(filter) > -1 ? "flex" : "none";
    }
}

function markComplete(btn) {
    var row = btn.closest("tr");
    row.cells[5].innerHTML = '<span class="badge badge-green">Completed</span>';
    btn.className = "btn btn-secondary btn-sm";
    btn.textContent = "Notes";
    btn.onclick = function () { viewNotes(this); };
    showToast("Appointment " + row.cells[0].textContent.trim() + " completed.");
}

function viewNotes(btn) {
    var row = btn.closest("tr");
    var notes = row.getAttribute("data-notes") || "Routine consultation completed.";
    openInfoModal("Appointment Notes", [
        { label: "Appt ID", value: row.cells[0].textContent.trim() },
        { label: "Patient", value: row.cells[1].textContent.trim() },
        { label: "Department", value: row.cells[2].textContent.trim() },
        { label: "Doctor", value: row.cells[3].textContent.trim() },
        { label: "Time Slot", value: row.cells[4].textContent.trim() },
        { label: "Notes", value: notes }
    ]);
}

function cancelAppointment(btn) {
    var row = btn.closest("tr");
    var apptId = row.cells[0].textContent.trim();
    if (confirm("Cancel appointment " + apptId + "?")) {
        row.parentNode.removeChild(row);
        showToast("Appointment " + apptId + " cancelled.");
    }
}

function bookAppointment() {
    var pname = document.getElementById("apname").value.trim();
    var dept = document.getElementById("adept").value;
    var doc = document.getElementById("adoc").value;
    var timeSlot = document.getElementById("atimeslot").value.trim();
    var reason = document.getElementById("areason").value.trim();

    if (pname === "" || timeSlot === "") {
        showToast("Enter patient name and time slot.");
        return false;
    }

    var apptId = "A-" + nextApptId++;
    var tbody = document.getElementById("apptTableBody");
    var row = tbody.insertRow(0);
    row.setAttribute("data-notes", reason || "General consultation.");

    var idCell = row.insertCell(0);
    idCell.className = "td-mono";
    idCell.textContent = apptId;
    row.insertCell(1).textContent = pname;
    row.insertCell(2).textContent = dept;
    row.insertCell(3).textContent = doc;
    row.insertCell(4).textContent = timeSlot;
    row.insertCell(5).innerHTML = '<span class="badge badge-amber">Waiting</span>';

    var actions = document.createElement("div");
    actions.className = "table-actions";

    var completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "btn btn-sm";
    completeBtn.textContent = "Complete";
    completeBtn.onclick = function () { markComplete(this); };

    var cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-danger btn-sm";
    cancelBtn.textContent = "Cancel";
    cancelBtn.onclick = function () { cancelAppointment(this); };

    actions.appendChild(completeBtn);
    actions.appendChild(cancelBtn);
    row.insertCell(6).appendChild(actions);

    document.getElementById("bookApptForm").reset();
    showToast("Appointment " + apptId + " booked.");
    return false;
}

function searchAppointments() {
    var filter = document.getElementById("apptSearch").value.toLowerCase();
    var rows = document.getElementById("apptTableBody").getElementsByTagName("tr");
    for (var i = 0; i < rows.length; i++) {
        rows[i].style.display = rows[i].textContent.toLowerCase().indexOf(filter) > -1 ? "" : "none";
    }
}

function toggleProfileStatus() {
    var badge = document.getElementById("profileStatusBadge");
    if (!badge) return;

    if (badge.textContent.indexOf("Online") > -1) {
        badge.className = "badge badge-amber";
        badge.textContent = "On Break";
        showToast("Status set to On Break.");
    } else {
        badge.className = "badge badge-green";
        badge.innerHTML = '<span class="dot"></span>Online';
        showToast("Status set to Online.");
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
        showToast("All fields are required.");
        return false;
    }

    if (newEmail.indexOf("@") === -1) {
        showToast("Enter a valid email.");
        return false;
    }

    document.getElementById("profileDisplayName").textContent = newName;
    document.getElementById("profileFullName").textContent = newName;
    document.getElementById("profileEmail").textContent = newEmail;
    document.getElementById("profilePhone").textContent = newPhone;
    document.getElementById("editProfileSection").style.display = "none";
    showToast("Profile updated.");
    return false;
}

function toggleChangePassword() {
    var editSec = document.getElementById("editProfileSection");
    var passSec = document.getElementById("changePasswordSection");
    editSec.style.display = "none";
    passSec.style.display = passSec.style.display === "none" ? "block" : "none";
}

function savePasswordChange() {
    var oldPass = document.getElementById("oldPass").value.trim();
    var newPass = document.getElementById("newPass").value.trim();
    var confirmPass = document.getElementById("confirmPass").value.trim();

    if (oldPass === "" || newPass === "" || confirmPass === "") {
        showToast("Fill in all password fields.");
        return false;
    }

    if (newPass.length < 4) {
        showToast("Password must be at least 4 characters.");
        return false;
    }

    if (newPass !== confirmPass) {
        showToast("Passwords do not match.");
        return false;
    }

    document.getElementById("changePasswordForm").reset();
    document.getElementById("changePasswordSection").style.display = "none";
    showToast("Password updated.");
    return false;
}
