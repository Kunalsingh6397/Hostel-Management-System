let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const roomsContainer = document.getElementById("roomsContainer");


// Room List

const rooms = [
    "101", "102", "103", "104", "105",
    "201", "202", "203", "204", "205",
    "301", "302", "303", "304", "305",
    "401", "402", "403", "404", "405"
];


// Add Student

studentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const studentId = document.getElementById("studentId").value;
    const phone = document.getElementById("phone").value;
    const department = document.getElementById("department").value;
    const room = document.getElementById("room").value;
    const checkIn = document.getElementById("checkIn").value;


    // Check duplicate Student ID

    const duplicateStudent = students.some(function(student) {
        return student.studentId === studentId;
    });

    if (duplicateStudent) {
        alert("Student ID already exists!");
        return;
    }


    // Check room availability

    const roomTaken = students.some(function(student) {
        return student.room === room;
    });

    if (roomTaken) {
        alert("This room is already occupied!");
        return;
    }


    const student = {
        name: name,
        studentId: studentId,
        phone: phone,
        department: department,
        room: room,
        checkIn: checkIn
    };


    students.push(student);


    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    studentForm.reset();

    showStudents();

    updateDashboard();

    generateRooms();

    showNotification();

});


// Show Students

function showStudents(data = students) {

    studentTable.innerHTML = "";

    if (data.length === 0) {

        studentTable.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center;">
                    No students found
                </td>
            </tr>
        `;

        return;
    }


    data.forEach(function(student, index) {

        studentTable.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${student.name}</td>

                <td>${student.studentId}</td>

                <td>${student.department}</td>

                <td>${student.phone}</td>

                <td>Room ${student.room}</td>

                <td>${student.checkIn}</td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteStudent(${index})"
                    >
                        <i class="fa-solid fa-trash"></i>
                        Delete
                    </button>

                </td>

            </tr>

        `;

    });

}


// Delete Student

function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to remove this student?"
    );


    if (confirmDelete) {

        students.splice(index, 1);

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        showStudents();

        updateDashboard();

        generateRooms();

    }

}


// Search Student

searchInput.addEventListener("input", function () {

    const searchValue =
        searchInput.value.toLowerCase();


    const filteredStudents =
        students.filter(function(student) {

            return (
                student.name.toLowerCase().includes(searchValue) ||
                student.studentId.toLowerCase().includes(searchValue) ||
                student.room.includes(searchValue)
            );

        });


    showStudents(filteredStudents);

});


// Update Dashboard

function updateDashboard() {

    const totalStudents = students.length;


    const occupiedRooms =
        new Set(
            students.map(function(student) {
                return student.room;
            })
        ).size;


    const availableRooms =
        rooms.length - occupiedRooms;


    document.getElementById("totalStudents").innerText =
        totalStudents;


    document.getElementById("occupiedRooms").innerText =
        occupiedRooms;


    document.getElementById("availableRooms").innerText =
        availableRooms;

}


// Generate Rooms

function generateRooms() {

    roomsContainer.innerHTML = "";


    rooms.forEach(function(room) {

        const student =
            students.find(function(student) {
                return student.room === room;
            });


        const status =
            student ? "Occupied" : "Available";


        const statusClass =
            student ? "occupied" : "available";


        roomsContainer.innerHTML += `

            <div class="room-card">

                <i class="fa-solid fa-bed ${statusClass}"></i>

                <h3>Room ${room}</h3>

                <p class="${statusClass}">
                    ${status}
                </p>

                ${
                    student
                    ? `<small>${student.name}</small>`
                    : `<small>Ready for student</small>`
                }

            </div>

        `;

    });

}


// Notification

function showNotification() {

    const notification =
        document.getElementById("notification");


    notification.classList.add("show");


    setTimeout(function () {

        notification.classList.remove("show");

    }, 3000);

}


// Initial Functions

showStudents();

updateDashboard();

generateRooms();