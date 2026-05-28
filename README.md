# Student Grade Checker

A web-based application to calculate student grades, GPAs, and Cumulative GPA (CGPA) with a user-friendly interface.

## Features

- ✅ **Add Multiple Subjects** - Track grades for multiple subjects
- ✅ **Automatic Grade Calculation** - Get letter grades based on marks
- ✅ **Individual GPA** - See Grade Point (GP) for each subject
- ✅ **CGPA Calculation** - Calculate Cumulative GPA across all subjects
- ✅ **Overall Performance Rating** - Get feedback based on CGPA
- ✅ **Delete Subjects** - Remove individual subjects from the list
- ✅ **Reset All** - Clear all data at once
- ✅ **Responsive Design** - Works on desktop and mobile devices

## Grading Scale

| Percentage Score | Letter Grade | Grade Point (GP) |
|------------------|--------------|------------------|
| 80% to 100%      | A+           | 4.00             |
| 75% to 79%       | A            | 3.75             |
| 70% to 74%       | A-           | 3.50             |
| 65% to 69%       | B+           | 3.25             |
| 60% to 64%       | B            | 3.00             |
| 55% to 59%       | B-           | 2.75             |
| 50% to 54%       | C+           | 2.50             |
| 45% to 49%       | C            | 2.25             |
| 40% to 44%       | D            | 2.00             |
| 0% to 39%        | F (Fail)     | 0.00             |

## Overall Performance Rating

Based on CGPA:

- **CGPA ≥ 3.75** → Excellent (A+)
- **CGPA ≥ 3.50** → Excellent (A-)
- **CGPA ≥ 3.25** → Very Good (B+)
- **CGPA ≥ 3.00** → Good (B)
- **CGPA ≥ 2.75** → Good (B-)
- **CGPA ≥ 2.50** → Satisfactory (C+)
- **CGPA ≥ 2.25** → Satisfactory (C)
- **CGPA ≥ 2.00** → Satisfactory (D)
- **CGPA < 2.00** → Below Average or Failing

## How to Use

1. **Enter Subject Name** - Type the name of the subject (e.g., Mathematics, Physics)
2. **Enter Marks** - Enter the marks obtained (0-100)
3. **Click "Add Subject"** - Add the subject to the table
4. **View Results** - See the grade, GP, and CGPA automatically calculated
5. **Delete/Reset** - Remove individual subjects or clear all data

### Keyboard Shortcuts
- Press **Enter** after entering marks to quickly add a subject

## File Structure

```
Student Grade Checker/
├── index.html      # HTML structure
├── script.js       # JavaScript functionality
├── style.css       # Styling and design
└── README.md       # This file
```

## Technical Details

- **Language**: HTML5, CSS3, JavaScript (Vanilla)
- **No External Dependencies** - Pure HTML/CSS/JavaScript
- **Local Storage Ready** - Can be extended to save data
- **Responsive** - Mobile-friendly design

## Color Coding

Each subject row is color-coded based on the grade:
- 🟢 **Green** - A+ and A grades
- 🟡 **Yellow/Orange** - B and C grades
- 🔴 **Red** - D and F grades

## Features Highlight

### CGPA Section
The CGPA section displays:
- Current cumulative GPA (out of 4.00)
- Overall performance rating
- Gradient background for visual appeal

### Subject Table
Shows all added subjects with:
- Subject name
- Marks obtained
- Letter grade
- Grade point (GP)
- Delete button for each subject

## Future Enhancements

- 💾 Save data to local storage
- 📊 Grade distribution chart
- 📥 Import/Export grades
- 🔢 Weighted GPA calculation
- 📱 Mobile app version

## Author

Created for educational purposes as part of a web development assignment.

---

**Last Updated**: May 2026
