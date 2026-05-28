const subjectInput = document.getElementById('subjectInput');
const marksInput = document.getElementById('marksInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const resetBtn = document.getElementById('resetBtn');
const tableBody = document.getElementById('tableBody');
const cgpaDisplay = document.getElementById('cgpaDisplay');
const cgpaGrade = document.getElementById('cgpaGrade');
const tableContainer = document.getElementById('tableContainer');
const cgpaSection = document.getElementById('cgpaSection');

let subjects = [];

// Function to determine grade
function getGrade(marks) {
    if (marks >= 80) {
        return 'A+';
    } else if (marks >= 75) {
        return 'A';
    } else if (marks >= 70) {
        return 'A-';
    } else if (marks >= 65) {
        return 'B+';
    } else if (marks >= 60) {
        return 'B';
    } else if (marks >= 55) {
        return 'B-';
    } else if (marks >= 50) {
        return 'C+';
    } else if (marks >= 45) {
        return 'C';
    } else if (marks >= 40) {
        return 'D';
    } else {
        return 'F';
    }
}

// Function to convert grade to GPA (4.0 scale)
function getGPA(grade) {
    const gpaMap = {
        'A+': 4.00,
        'A': 3.75,
        'A-': 3.50,
        'B+': 3.25,
        'B': 3.00,
        'B-': 2.75,
        'C+': 2.50,
        'C': 2.25,
        'D': 2.00,
        'F': 0.00
    };
    return gpaMap[grade];
}

// Function to get grade class for styling
function getGradeClass(grade) {
    const classMap = {
        'A+': 'grade-a-plus',
        'A': 'grade-a',
        'A-': 'grade-a-minus',
        'B+': 'grade-b-plus',
        'B': 'grade-b',
        'B-': 'grade-b-minus',
        'C+': 'grade-c-plus',
        'C': 'grade-c',
        'D': 'grade-d',
        'F': 'grade-fail'
    };
    return classMap[grade];
}

// Add subject
function addSubject() {
    const subject = subjectInput.value.trim();
    const marksValue = marksInput.value.trim();

    // Validate input
    if (subject === '') {
        alert('Please enter a subject name!');
        return;
    }

    if (marksValue === '') {
        alert('Please enter marks!');
        return;
    }

    const marks = parseFloat(marksValue);

    // Check if input is a valid number
    if (isNaN(marks)) {
        alert('Please enter a valid number!');
        marksInput.value = '';
        return;
    }

    // Check if marks are in valid range
    if (marks < 0 || marks > 100) {
        alert('Please enter a number between 0 and 100!');
        marksInput.value = '';
        return;
    }

    // Get grade and GPA
    const grade = getGrade(marks);
    const gpa = getGPA(grade);

    // Add to subjects array
    subjects.push({
        name: subject,
        marks: marks,
        grade: grade,
        gpa: gpa
    });

    // Clear inputs
    subjectInput.value = '';
    marksInput.value = '';
    subjectInput.focus();

    // Update display
    updateTable();
    updateCGPA();
}

// Update table
function updateTable() {
    tableBody.innerHTML = '';

    subjects.forEach((subject, index) => {
        const row = document.createElement('tr');
        row.className = getGradeClass(subject.grade);

        row.innerHTML = `
            <td>${subject.name}</td>
            <td>${subject.marks}</td>
            <td class="grade-cell">${subject.grade}</td>
            <td>${subject.gpa.toFixed(2)}</td>
            <td><button class="delete-btn" onclick="deleteSubject(${index})">Delete</button></td>
        `;

        tableBody.appendChild(row);
    });

    // Show/hide table
    if (subjects.length > 0) {
        tableContainer.classList.add('show');
        cgpaSection.classList.add('show');
    } else {
        tableContainer.classList.remove('show');
        cgpaSection.classList.remove('show');
    }
}

// Delete subject
function deleteSubject(index) {
    subjects.splice(index, 1);
    updateTable();
    updateCGPA();
}

// Calculate CGPA
function updateCGPA() {
    if (subjects.length === 0) {
        cgpaDisplay.textContent = '-';
        cgpaGrade.textContent = '-';
        return;
    }

    const totalGPA = subjects.reduce((sum, subject) => sum + subject.gpa, 0);
    const cgpa = totalGPA / subjects.length;

    cgpaDisplay.textContent = cgpa.toFixed(2);

    // Determine overall grade based on CGPA (matching actual grade point values)
    let overallGrade = '';
    if (cgpa >= 3.75) {
        overallGrade = 'Excellent (A+)';
    } else if (cgpa >= 3.50) {
        overallGrade = 'Excellent (A-)';
    } else if (cgpa >= 3.25) {
        overallGrade = 'Very Good (B+)';
    } else if (cgpa >= 3.00) {
        overallGrade = 'Good (B)';
    } else if (cgpa >= 2.75) {
        overallGrade = 'Good (B-)';
    } else if (cgpa >= 2.50) {
        overallGrade = 'Satisfactory (C+)';
    } else if (cgpa >= 2.25) {
        overallGrade = 'Satisfactory (C)';
    } else if (cgpa >= 2.00) {
        overallGrade = 'Satisfactory (D)';
    } else if (cgpa >= 1.0) {
        overallGrade = 'Below Average (D)';
    } else {
        overallGrade = 'Failing (F)';
    }

    cgpaGrade.textContent = overallGrade;
}

// Add Subject button click event
addBtn.addEventListener('click', addSubject);

// Clear button click event
clearBtn.addEventListener('click', function() {
    subjectInput.value = '';
    marksInput.value = '';
    subjectInput.focus();
});

// Reset All button click event
resetBtn.addEventListener('click', function() {
    if (subjects.length > 0 && confirm('Are you sure you want to clear all subjects?')) {
        subjects = [];
        updateTable();
        updateCGPA();
    }
});

// Allow Enter key to add subject
marksInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addSubject();
    }
});

// Focus on input on page load
subjectInput.focus();
