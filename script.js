
function showMessage() {
    alert("Welcome to EduSmart! Start your learning journey.");
}

function enroll(courseName) {
    alert("You selected " + courseName + " Course!");
}

// Student Login
function loginStudent(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const password = document.getElementById("studentPassword").value;
    const error = document.getElementById("loginError");
    const savedEmail = localStorage.getItem("studentEmail");
    const savedPassword = localStorage.getItem("studentPassword");

    if (!savedEmail || !savedPassword) {
        error.innerText = "Please create an account before logging in.";
        return;
    }

    if (email !== savedEmail || password !== savedPassword) {
        error.innerText = "Email or password is incorrect.";
        return;
    }

    error.innerText = "";
    localStorage.setItem("studentName", name);

    document.getElementById("welcomeStudent").innerText =
        "Welcome " + name + "!";

    document.getElementById("login").style.display = "none";

    document.getElementById("dashboard").style.display = "block";

    console.log("Student Name:", name);
    console.log("Student Email:", email);
}

// Student Logout
function logoutStudent() {
    document.getElementById("dashboard").style.display = "none";

    document.getElementById("login").style.display = "block";

    document.getElementById("loginForm").reset();
}

const questions = [
    {
        question: "1. HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Language"
        ],
        answer: 0
    },

    {
        question: "2. CSS is used for?",
        options: [
            "Database",
            "Website Styling",
            "Programming",
            "Operating System"
        ],
        answer: 1
    },

    {
        question: "3. JavaScript is used for?",
        options: [
            "Making websites interactive",
            "Only designing",
            "Only database",
            "Hardware"
        ],
        answer: 0
    }
];

function startTest() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("testSection").style.display = "block";

    document.getElementById("testResult").innerText = "";

    let html = "";

    questions.forEach((q, index) => {

        html += `<h3>${q.question}</h3>`;

        q.options.forEach((option, i) => {

            html += `
                <label>
                    <input type="radio"
                    name="q${index}"
                    value="${i}">
                    ${option}
                </label>
                <br>
            `;
        });

    });

    document.getElementById("questionContainer").innerHTML = html;
}

function submitTest() {

    let score = 0;

    questions.forEach((q, index) => {

        let selected = document.querySelector(
            'input[name="q' + index + '"]:checked'
        );

        if (selected && Number(selected.value) === q.answer) {
            score++;
        }

    });

    document.getElementById("testResult").innerText =
        "Your Score: " + score + " / " + questions.length;

    const history = JSON.parse(
        localStorage.getItem("eduSmartResults") || "[]"
    );

    history.push({
        score: score,
        total: questions.length,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("eduSmartResults", JSON.stringify(history));
}

function viewResults() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("resultsSection").style.display = "block";

    let history = JSON.parse(
        localStorage.getItem("eduSmartResults") || "[]"
    );

    let html = "";

    if (history.length === 0) {

        html = "<h3>No Results Available Yet</h3>";

    } else {

        history.forEach((result, index) => {

            html += `
                <div class="course">

                    <h3>Test ${index + 1}</h3>

                    <p>Score: ${result.score} / ${result.total}</p>

                    <p>Date: ${result.date}</p>

                </div>
            `;

        });

    }

    document.getElementById("resultsContainer").innerHTML = html;
}

function backToDashboard() {
    document.getElementById("testSection").style.display = "none";
    document.getElementById("resultsSection").style.display = "none";
    document.getElementById("adminSection").style.display = "none";
    document.getElementById("attendanceSection").style.display = "none";
    document.getElementById("profileSection").style.display = "none";
    document.getElementById("notificationSection").style.display = "none";
    document.getElementById("feedbackSection").style.display = "none";
    document.getElementById("contactSection").style.display = "none";
    document.getElementById("certificateSection").style.display = "none";
    document.getElementById("analyticsSection").style.display = "none";
    document.getElementById("studentSection").style.display = "none";
    document.getElementById("registerSection").style.display = "none";
    document.getElementById("changePasswordSection").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

function clearResults() {

    localStorage.removeItem("eduSmartResults");

    viewResults();
}

let courses = JSON.parse(
    localStorage.getItem("eduSmartCourses") || "[]"
);

function openAdmin() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("adminSection").style.display = "block";

    displayCourses();
}

function addCourse(event) {

    event.preventDefault();

    let name = document.getElementById("courseName").value;

    let description =
        document.getElementById("courseDescription").value;

    courses.push({
        name: name,
        description: description
    });

    localStorage.setItem(
        "eduSmartCourses",
        JSON.stringify(courses)
    );

    document.getElementById("courseForm").reset();

    displayCourses();
}

function displayCourses() {

    let html = "";

    courses.forEach((course, index) => {

        html += `
            <div class="course">

                <h3>${escapeHtml(course.name)}</h3>

                <p>${escapeHtml(course.description)}</p>

                <button onclick="openCourse(${index})">
                    Open
                </button>
                <button onclick="deleteCourse(${index})">
                    Delete
                </button>

            </div>
        `;
    });

    document.getElementById("adminCourseList").innerHTML = html;
}

function deleteCourse(index) {

    courses.splice(index, 1);

    localStorage.setItem(
        "eduSmartCourses",
        JSON.stringify(courses)
    );

    displayCourses();
}

function openCourse(index) {
    let savedCourses = JSON.parse(
        localStorage.getItem("eduSmartCourses") || "[]"
    );

    let course = savedCourses[index];

    if (course) {
        alert(
            "Course Name: " + course.name +
            "\nDescription: " + course.description
        );
    }
}

function showLecture() {
    let videoUrl = prompt("Enter YouTube Video URL:");

    if (videoUrl && isSafeExternalUrl(videoUrl)) {
        window.open(videoUrl, "_blank");
    }
}

function showNotes() {
    let notesUrl = prompt("Enter Notes PDF URL:");

    if (notesUrl && isSafeExternalUrl(notesUrl)) {
        window.open(notesUrl, "_blank");
    }
}

function isSafeExternalUrl(url) {
    try {
        const parsedUrl = new URL(url);
        return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
    } catch {
        alert("Please enter a valid HTTP or HTTPS URL.");
        return false;
    }
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
function showAttendance() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("attendanceSection").style.display = "block";
}

function markAttendance(status) {
    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    attendance.push(status);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    let present = attendance.filter(a => a === "Present").length;
    let absent = attendance.filter(a => a === "Absent").length;

    document.getElementById("attendanceCount").innerText =
        "Present: " + present + " | Absent: " + absent;
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
function showProfile() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("profileSection").style.display = "block";

    document.getElementById("profileName").innerText =
        localStorage.getItem("studentName") || "Student";

    document.getElementById("profileEmail").innerText =
        localStorage.getItem("studentEmail") || "Not Added";
}

function editProfile() {
    let name = prompt("Enter your name:");
    let email = prompt("Enter your email:");

    if (name && email) {
        localStorage.setItem("studentName", name);
        localStorage.setItem("studentEmail", email);
        showProfile();
    }
}
function searchCourses() {
    let searchValue = document
        .getElementById("searchCourse")
        .value.toLowerCase();

    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];

    let courseList = document.getElementById("courseList");

    courseList.innerHTML = "";

    courses.forEach((course, index) => {
        if (course.name.toLowerCase().includes(searchValue)) {
            courseList.innerHTML += `
                <div class="course-card">
                    <h3 onclick="openCourse(${index})">
                        ${course.name}
                    </h3>
                    <p>${course.description}</p>
                </div>
            `;
        }
    });
}
function showNotifications() {
    document.getElementById("dashboard").style.display = "none";
    let section = document.getElementById("notificationSection");
    section.style.display = "block";

    let notifications =
        JSON.parse(localStorage.getItem("notifications")) || [];

    let list = document.getElementById("notificationList");

    list.innerHTML = "";

    if (notifications.length === 0) {
        list.innerHTML = "<li>No new notifications</li>";
    }

    notifications.forEach(function(note) {
        list.innerHTML += `<li>${note}</li>`;
    });
}

function addNotification(message) {
    let notifications =
        JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push(message);

    localStorage.setItem("notifications", JSON.stringify(notifications));
}
addNotification("Welcome to EduSmart!");
function showFeedback() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("feedbackSection").style.display = "block";
}

function submitFeedback() {
    let rating = document.getElementById("feedbackRating").value;
    let message = document.getElementById("feedbackMessage").value;

    let feedback = JSON.parse(localStorage.getItem("feedback")) || [];

    feedback.push({
        rating: rating,
        message: message
    });

    localStorage.setItem("feedback", JSON.stringify(feedback));

    document.getElementById("feedbackResult").innerText =
        "Thank you for your feedback! ⭐";

    document.getElementById("feedbackMessage").value = "";
}
function showContact() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("contactSection").style.display = "block";
}

function sendMessage() {
    let message = document.getElementById("contactMessage").value;

    if (message.trim() === "") {
        alert("Please write a message!");
        return;
    }

    let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

    messages.push(message);

    localStorage.setItem("contactMessages", JSON.stringify(messages));

    document.getElementById("contactResult").innerText =
        "Message saved successfully!";

    document.getElementById("contactMessage").value = "";
}
function showDashboard() {
    document.getElementById("dashboardSection").style.display = "block";
}

function logout() {
    let confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        document.getElementById("dashboardSection").style.display = "none";
        document.getElementById("loginSection").style.display = "block";
        alert("Logged out successfully!");
    }
}
function updateDashboardStats() {
    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];
    let results = JSON.parse(localStorage.getItem("eduSmartResults")) || [];
    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    let totalCourses = document.getElementById("totalCourses");
    let totalTests = document.getElementById("totalTests");
    let totalAttendance = document.getElementById("totalAttendance");

    if (totalCourses) totalCourses.innerText = courses.length;
    if (totalTests) totalTests.innerText = results.length;
    if (totalAttendance) {
        totalAttendance.innerText =
            attendance.filter(a => a === "Present").length;
    }
}
updateDashboardStats();
function showCertificate() {
    let name = localStorage.getItem("studentName") || "Student";
    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];

    if (courses.length === 0) {
        alert("Please add a course first!");
        return;
    }

    let course = courses[0];

    document.getElementById("certificateName").innerText = name;
    document.getElementById("certificateCourse").innerText = course.name;

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("certificateSection").style.display = "block";
}
function backupData() {
    let data = {};

    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        data[key] = localStorage.getItem(key);
    }

    let file = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    let link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "EduSmart_Backup.json";
    link.click();

    URL.revokeObjectURL(link.href);

    alert("Backup downloaded successfully!");
}

function restoreData(event) {
    let file = event.target.files[0];

    if (!file) return;

    let reader = new FileReader();

    reader.onload = function(e) {
        try {
            let data = JSON.parse(e.target.result);

            if (typeof data !== "object" || data === null || Array.isArray(data)) {
                throw new Error("Invalid backup");
            }

            Object.keys(data).forEach(function(key) {
                if (typeof data[key] === "string") {
                    localStorage.setItem(key, data[key]);
                }
            });

            alert("Data restored successfully!");
            location.reload();

        } catch (error) {
            alert("Invalid backup file!");
        }
    };

    reader.readAsText(file);
}
function showAnalytics() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("analyticsSection").style.display = "block";

    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];
    let results = JSON.parse(localStorage.getItem("eduSmartResults")) || [];
    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    document.getElementById("courseBar").innerText =
        "Total Courses: " + courses.length;

    document.getElementById("testBar").innerText =
        "Tests Completed: " + results.length;

    document.getElementById("attendanceBar").innerText =
        "Present: " + attendance.filter(a => a === "Present").length;
}
function showStudents() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("studentSection").style.display = "block";
    displayStudents();
}

function addStudent() {
    let name = document.getElementById("newStudentName").value;
    let email = document.getElementById("newStudentEmail").value;

    if (name.trim() === "" || email.trim() === "") {
        alert("Please enter name and email!");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push({
        name: name,
        email: email
    });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("newStudentName").value = "";
    document.getElementById("newStudentEmail").value = "";

    displayStudents();
}

function displayStudents() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {
        list.innerHTML += `
            <div class="course-card">
                <h3>${student.name}</h3>
                <p>${student.email}</p>
                <button onclick="deleteStudent(${index})">Delete</button>
            </div>
        `;
    });
}

function deleteStudent(index) {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}
function togglePassword() {
    let password = document.getElementById("studentPassword");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}
function forgotPassword() {
    let email = prompt("Enter your registered email:");

    if (email === null || email.trim() === "") {
        return;
    }

    let savedEmail = localStorage.getItem("studentEmail");

    if (email.trim() === savedEmail) {
        document.getElementById("forgotMessage").innerText =
            "Demo: Email matched. Real password reset needs a backend.";
    } else {
        document.getElementById("forgotMessage").innerText =
            "Email not found!";
    }
}

function showRegister() {
    document.getElementById("login").style.display = "none";
    document.getElementById("registerSection").style.display = "block";
}

function registerStudent() {
    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim();
    let password = document.getElementById("registerPassword").value;

    let message = document.getElementById("registerMessage");

    if (name === "" || email === "" || password === "") {
        message.innerText = "Please fill all fields!";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.innerText = "Please enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        message.innerText = "Password must be at least 6 characters!";
        return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentPassword", password);

    message.innerText = "Registration successful! Please Login.";
    document.getElementById("studentName").value = name;
    document.getElementById("studentEmail").value = email;
    document.getElementById("studentPassword").value = "";
}
function showLogin() {
    document.getElementById("registerSection").style.display = "none";
    document.getElementById("login").style.display = "block";
}
let studentName = localStorage.getItem("studentName") || "Student";

let welcomeName = document.getElementById("welcomeName");
if (welcomeName) {
    welcomeName.innerText = studentName;
}
function showChangePassword() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("changePasswordSection").style.display = "block";
}

function changePassword() {
    let oldPassword = document.getElementById("oldPassword").value;
    let newPassword = document.getElementById("newPassword").value;

    let savedPassword = localStorage.getItem("studentPassword");
    let message = document.getElementById("passwordMessage");

    if (oldPassword !== savedPassword) {
        message.innerText = "Old password is incorrect!";
        return;
    }

    if (newPassword.length < 6) {
        message.innerText = "New password must be at least 6 characters!";
        return;
    }

    localStorage.setItem("studentPassword", newPassword);

    message.innerText = "Password changed successfully!";
}