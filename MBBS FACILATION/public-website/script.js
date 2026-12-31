// MOBILE NAVIGATION

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    // CLOSE MENU AFTER CLICKING A LINK
    document.querySelectorAll("#navMenu a").forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
        });
    });

}

// ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");
if (enquiryForm && formMessage) {
enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        formMessage.textContent = "Please enter a valid 10-digit mobile number.";
        return;
    }

    if (!name || !email) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    formMessage.textContent =
        "Thank you! Your enquiry form has been validated. Backend connection is pending.";

    enquiryForm.reset();

});
}
// STUDENT REGISTRATION FORM

const studentRegisterForm = document.getElementById("studentRegisterForm");

if (studentRegisterForm) {

    studentRegisterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const phone = document.getElementById("regPhone").value;

        const message = document.getElementById("registerMessage");

        if (!/^[0-9]{10}$/.test(phone)) {
            message.textContent = "Enter a valid 10-digit mobile number.";
            return;
        }

        if (password.length < 8) {
            message.textContent = "Password must contain at least 8 characters.";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        message.textContent =
            "Registration form validated. Backend integration is pending.";

    });

}
// College Preference Functionality

const addCollegeBtn = document.getElementById("addCollegeBtn");

if (addCollegeBtn) {

    const collegeList = document.getElementById("collegePreferenceList");

    addCollegeBtn.addEventListener("click", function () {

        const collegeName = document.getElementById("collegeName").value;
        const collegeType = document.getElementById("collegeType").value;
        const collegeCity = document.getElementById("collegeCity").value.trim();

        if (!collegeName || !collegeType || !collegeCity) {
            alert("Please fill in all college preference details.");
            return;
        }

        const collegeCard = document.createElement("div");
        collegeCard.style.cssText =
            "padding:15px;margin-top:15px;border:1px solid #ddd;border-radius:8px;";

        const details = document.createElement("p");
        details.textContent =
            collegeName + " | " + collegeType + " | " + collegeCity;

        collegeCard.appendChild(details);
        collegeList.appendChild(collegeCard);

        document.getElementById("collegeName").value = "";
        document.getElementById("collegeType").value = "";
        document.getElementById("collegeCity").value = "";

        alert("College preference added successfully!");
    });
}
// COUNSELLING APPOINTMENT FUNCTIONALITY

const bookCounsellingBtn = document.getElementById("bookCounsellingBtn");

if (bookCounsellingBtn) {

    bookCounsellingBtn.addEventListener("click", function () {

        const type = document.getElementById("counsellingType").value;
        const date = document.getElementById("appointmentDate").value;
        const time = document.getElementById("appointmentTime").value;
        const message = document.getElementById("counsellingMessage").value.trim();

        if (!type || !date || !time) {
            alert("Please select counselling type, date and time.");
            return;
        }

        const selectedDate = new Date(date + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("Please select a future date.");
            return;
        }

        const appointmentList = document.getElementById("counsellingAppointmentList");

        const appointmentCard = document.createElement("div");

        appointmentCard.style.cssText =
            "padding:18px;margin-top:20px;border:1px solid #ddd;border-radius:8px;background:#fff;";

        appointmentCard.innerHTML = `
            <h3>Appointment Request Submitted</h3>
            <p><strong>Type:</strong> ${type}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Message:</strong> ${message || "No additional message"}</p>
            <p style="color:#a51e38;"><strong>Status: Pending Confirmation</strong></p>
        `;

        appointmentList.appendChild(appointmentCard);

        document.getElementById("counsellingType").value = "";
        document.getElementById("appointmentDate").value = "";
        document.getElementById("appointmentTime").value = "";
        document.getElementById("counsellingMessage").value = "";

        alert("Appointment request submitted successfully!");
    });
}
// STUDENT PROFILE SAVE FUNCTIONALITY

const saveProfileBtn = document.getElementById("saveProfileBtn");
const studentProfileForm = document.getElementById("studentProfileForm");

if (saveProfileBtn && studentProfileForm) {

    saveProfileBtn.addEventListener("click", function () {

        const fields = studentProfileForm.querySelectorAll(
            "input, select, textarea"
        );

        let profileData = [];

        fields.forEach(function (field) {
            profileData.push(field.value.trim());
        });

        const isEmpty = profileData.some(value => value === "");

        if (isEmpty) {
            alert("Please complete all profile details.");
            return;
        }

        localStorage.setItem(
            "studentProfile",
            JSON.stringify(profileData)
        );

        alert("Profile saved successfully!");
    });
}
// ACADEMIC DETAILS SAVE FUNCTIONALITY

const academicSection = document.getElementById("academic");
const saveAcademicBtn = document.getElementById("saveAcademicBtn");

if (academicSection && saveAcademicBtn) {

    saveAcademicBtn.addEventListener("click", function () {

        const fields = academicSection.querySelectorAll("input, select");

        let academicData = [];

        fields.forEach(function (field) {
            academicData.push(field.value.trim());
        });

        const isEmpty = academicData.some(value => value === "");

        if (isEmpty) {
            alert("Please complete all academic details.");
            return;
        }

        localStorage.setItem(
            "studentAcademic",
            JSON.stringify(academicData)
        );

        alert("Academic details saved successfully!");
    });

}
// NEET DETAILS SAVE FUNCTIONALITY

const neetSection = document.getElementById("neet");
const saveNeetBtn = document.getElementById("saveNeetBtn");

if (neetSection && saveNeetBtn) {

    saveNeetBtn.addEventListener("click", function () {

        const fields = neetSection.querySelectorAll("input, select");

        let neetData = [];

        fields.forEach(function (field) {
            neetData.push(field.value.trim());
        });

        const isEmpty = neetData.some(value => value === "");

        if (isEmpty) {
            alert("Please complete all NEET details.");
            return;
        }

        localStorage.setItem(
            "studentNeetDetails",
            JSON.stringify(neetData)
        );

        alert("NEET details saved successfully!");
    });
}
// STUDENT DOCUMENT UPLOAD FUNCTIONALITY

const documentInputs = document.querySelectorAll(
    '#documents input[type="file"]'
);

documentInputs.forEach(function (input) {

    const fileName = document.createElement("small");

    fileName.style.display = "block";
    fileName.style.marginTop = "8px";
    fileName.style.color = "#238b57";

    input.parentElement.appendChild(fileName);

    input.addEventListener("change", function () {

        const file = input.files[0];

        if (!file) {
            fileName.textContent = "";
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Only PDF, JPG and PNG files are allowed.");
            input.value = "";
            fileName.textContent = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("File size must not exceed 5 MB.");
            input.value = "";
            fileName.textContent = "";
            return;
        }

        fileName.textContent = "✓ Selected: " + file.name;

    });

});
// DOCUMENT UPLOAD SUMMARY

function updateDocumentSummary() {

    const inputs = document.querySelectorAll(
        '#documents input[type="file"]'
    );

    const total = inputs.length;

    let selected = 0;

    inputs.forEach(function(input) {
        if (input.files.length > 0) {
            selected++;
        }
    });

    const pending = total - selected;
    const percentage = total > 0
        ? Math.round((selected / total) * 100)
        : 0;

    document.getElementById("totalDocuments").textContent = total;
    document.getElementById("selectedDocuments").textContent = selected;
    document.getElementById("pendingDocuments").textContent = pending;

    document.getElementById("documentProgressBar").style.width =
        percentage + "%";

    document.getElementById("documentProgressText").textContent =
        percentage + "% Completed";
}

document.querySelectorAll('#documents input[type="file"]')
.forEach(function(input) {
    input.addEventListener("change", updateDocumentSummary);
});

updateDocumentSummary();
// DOCUMENT VERIFICATION STATUS

const uploadItems = document.querySelectorAll(
    "#documents .upload-document"
);

uploadItems.forEach(function(item) {

    const input = item.querySelector('input[type="file"]');

    if (!input) return;

    const status = document.createElement("div");

    status.className = "document-verification-status";
    status.textContent = "Status: Not Uploaded";

    item.appendChild(status);

    input.addEventListener("change", function() {

        if (input.files.length > 0) {
            status.textContent = "Status: Pending Verification";
            status.classList.add("pending");
        } else {
            status.textContent = "Status: Not Uploaded";
            status.classList.remove("pending");
        }

    });

});
const studentButton = document.getElementById("studentButton");
const studentMenu = document.getElementById("studentMenu");
if (studentButton && studentMenu) {

    studentButton.addEventListener("click", function(event) {
        event.stopPropagation();
        studentMenu.classList.toggle("show");
    });

    document.addEventListener("click", function(event) {
        if (!studentMenu.contains(event.target) &&
            !studentButton.contains(event.target)) {
            studentMenu.classList.remove("show");
        }
    });

}