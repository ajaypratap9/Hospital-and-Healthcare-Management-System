// Gla Free Hospital Management System
// One shared JavaScript file for patients.html and appointments.html.
// Data is saved in this browser using LocalStorage.

"use strict";

function readData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        console.error("Could not read saved data:", error);
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Safely display user-entered text in HTML.
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        return ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character];
    });
}

// -------------------- PATIENTS --------------------

let patients = readData("patients");

const patientForm = document.getElementById("patientForm");
const patientTableBody = document.getElementById("patientTableBody");

function displayPatients() {
    if (!patientTableBody) return;

    patientTableBody.innerHTML = "";

    if (patients.length === 0) {
        patientTableBody.innerHTML =
            '<tr><td colspan="5" class="empty-message">No patients registered yet.</td></tr>';
        return;
    }

    patients.forEach((patient, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHTML(patient.id)}</td>
            <td>${escapeHTML(patient.name)}</td>
            <td>${escapeHTML(patient.age)} / ${escapeHTML(patient.gender)}</td>
            <td>${escapeHTML(patient.blood || "—")}</td>
            <td><button type="button" class="danger-btn" onclick="deletePatient(${index})">Delete</button></td>
        `;
        patientTableBody.appendChild(row);
    });
}

if (patientForm) {
    patientForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("pname").value.trim();
        const age = document.getElementById("age").value;
        const gender = document.getElementById("gender").value;
        const blood = document.getElementById("bloodgroup").value.trim();

        if (!name || !age || Number(age) < 0) {
            alert("Please enter a valid patient name and age.");
            return;
        }

        const patient = {
            id: "P-" + Date.now(),
            name: name,
            age: age,
            gender: gender,
            blood: blood
        };

        patients.push(patient);
        saveData("patients", patients);
        displayPatients();
        patientForm.reset();
        alert("Patient registered successfully!");
    });
}

function deletePatient(index) {
    if (!confirm("Are you sure you want to delete this patient?")) return;

    patients.splice(index, 1);
    saveData("patients", patients);
    displayPatients();
}

displayPatients();

// -------------------- APPOINTMENTS --------------------

let appointments = readData("appointments");

const appointmentForm = document.getElementById("appointmentForm");
const appointmentTableBody = document.getElementById("appointmentTableBody");

function displayAppointments() {
    if (!appointmentTableBody) return;

    appointmentTableBody.innerHTML = "";

    if (appointments.length === 0) {
        appointmentTableBody.innerHTML =
            '<tr><td colspan="7" class="empty-message">No appointments scheduled yet.</td></tr>';
        return;
    }

    appointments.forEach((appointment, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHTML(appointment.id)}</td>
            <td>${escapeHTML(appointment.name)}</td>
            <td>${escapeHTML(appointment.dept)}</td>
            <td>${escapeHTML(appointment.doc)}</td>
            <td>${escapeHTML(appointment.time)}</td>
            <td class="${appointment.status === "Completed" ? "status-completed" : "status-waiting"}">${escapeHTML(appointment.status)}</td>
            <td>
                ${appointment.status !== "Completed"
                    ? `<button type="button" onclick="completeAppointment(${index})">Mark Complete</button>`
                    : ""}
                <button type="button" class="danger-btn" onclick="deleteAppointment(${index})">Delete</button>
            </td>
        `;
        appointmentTableBody.appendChild(row);
    });
}

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("apname").value.trim();
        const dept = document.getElementById("dept").value;
        const doc = document.getElementById("doc").value;
        const time = document.getElementById("time_slot").value;
        const reason = document.getElementById("reason").value.trim();

        if (!name || !time) {
            alert("Please enter the patient name and appointment date/time.");
            return;
        }

        const appointment = {
            id: "A-" + Date.now(),
            name: name,
            dept: dept,
            doc: doc,
            time: new Date(time).toLocaleString(),
            reason: reason,
            status: "Waiting"
        };

        appointments.push(appointment);
        saveData("appointments", appointments);
        displayAppointments();
        appointmentForm.reset();
        alert("Appointment scheduled successfully!");
    });
}

function completeAppointment(index) {
    appointments[index].status = "Completed";
    saveData("appointments", appointments);
    displayAppointments();
}

function deleteAppointment(index) {
    if (!confirm("Are you sure you want to delete this appointment?")) return;

    appointments.splice(index, 1);
    saveData("appointments", appointments);
    displayAppointments();
}

displayAppointments();
