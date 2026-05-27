const marksInput = document.getElementById('marksInput');
const checkBtn = document.getElementById('checkBtn');
const clearBtn = document.getElementById('clearBtn');
const result = document.getElementById('result');
const gradeDisplay = document.getElementById('gradeDisplay');
const marksDisplay = document.getElementById('marksDisplay');

// Function to determine grade
function getGrade(marks) {
    if (marks >= 80) {
        return 'A';
    } else if (marks >= 60) {
        return 'B';
    } else if (marks >= 50) {
        return 'C';
    } else if (marks >= 40) {
        return 'D';
    } else {
        return 'Fail';
    }
}

// Function to get grade class for styling
function getGradeClass(grade) {
    const classMap = {
        'A': 'grade-a',
        'B': 'grade-b',
        'C': 'grade-c',
        'D': 'grade-d',
        'Fail': 'grade-fail'
    };
    return classMap[grade];
}

// Check grade button click event
checkBtn.addEventListener('click', function() {
    const marksValue = marksInput.value.trim();

    // Validate input
    if (marksValue === '') {
        alert('Please enter a number!');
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

    // Get grade
    const grade = getGrade(marks);
    const gradeClass = getGradeClass(grade);

    // Display result
    gradeDisplay.textContent = grade;
    gradeDisplay.className = gradeClass;
    marksDisplay.textContent = marks;
    result.classList.add('show');
});

// Clear button click event
clearBtn.addEventListener('click', function() {
    marksInput.value = '';
    result.classList.remove('show');
    marksInput.focus();
});

// Allow Enter key to check grade
marksInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkBtn.click();
    }
});

// Focus on input on page load
marksInput.focus();
