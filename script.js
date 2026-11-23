// BASIC JAVASCRIPT FOR PATIENTS AND APPOINTMENTS PAGE

// PATIENT PAGE
var patientForm = document.getElementById("patientForm");

if (patientForm) {
    patientForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var name = document.getElementById("pname").value;
        var age = document.getElementById("age").value;
        var gender = document.getElementById("gender").value;
        var blood = document.getElementById("bloodgroup").value;

        if (name == "" || age == "") {
            alert("Please fill all required fields.");
        } else {
            var table = document.getElementById("patientTable");
            var row = table.insertRow();

            row.insertCell(0).innerHTML = "P-" + (4501 + table.rows.length - 2);
            row.insertCell(1).innerHTML = name;
            row.insertCell(2).innerHTML = age + " / " + gender.charAt(0);
            row.insertCell(3).innerHTML = blood;
            row.insertCell(4).innerHTML = "Not Provided";
            row.insertCell(5).innerHTML = "OPD";
            row.insertCell(6).innerHTML = "New Patient";

            alert("Patient registered successfully!");
            patientForm.reset();
        }
    });
}

function viewPatient(name) {
    alert("Patient Name: " + name);
}


// APPOINTMENTS PAGE
var appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var name = document.getElementById("apname").value;
        var department = document.getElementById("dept").value;
        var doctor = document.getElementById("doc").value;
        var time = document.getElementById("time_slot").value;

        if (name == "" || time == "") {
            alert("Please fill all required fields.");
        } else {
            var table = document.getElementById("appointmentTable");
            var row = table.insertRow();

            row.insertCell(0).innerHTML = "A-" + (1001 + table.rows.length - 2);
            row.insertCell(1).innerHTML = name;
            row.insertCell(2).innerHTML = department;
            row.insertCell(3).innerHTML = doctor;
            row.insertCell(4).innerHTML = time;
            row.insertCell(5).innerHTML = "Waiting";
            row.insertCell(6).innerHTML =
                '<button type="button" onclick="completeAppointment(this)">Mark Complete</button>';

            alert("Appointment scheduled successfully!");
            appointmentForm.reset();
        }
    });
}

function viewAppointment(name) {
    alert("Appointment details for: " + name);
}

function completeAppointment(button) {
    var row = button.parentElement.parentElement;
    row.cells[5].innerHTML = "Completed";
    row.cells[5].style.color = "green";
    row.cells[5].style.fontWeight = "bold";
    button.innerHTML = "Completed";
    button.disabled = true;

    alert("Appointment marked as completed!");
}
