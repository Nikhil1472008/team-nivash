# collage management

**One-line pitch:** A college student app for Rahul to manage attendance, assignment deadlines and career skill development on one phone.

## 1. The person and the problem

**Person:** Rahul, our college friend, who has 7 subjects (Physics, Chemistry, Math, C Programming, Tamil, English, EG).

**Pain:** He struggles to maintain attendance, submit assignments on time and decide which career skills to learn.

## 2. When and where they use it

On his phone, before class starts, when he has only a few minutes and needs everything in one place.

## 3. Features (most important first)

1. Attendance Calculator: Track attendance percentage for each subject and overall, show warnings when it falls below 75%, and show how many more classes he needs to attend to reach 75%.
2. Assignment Tracker: Record assignments with names, subjects and due dates, view today's, tomorrow's, pending and overdue tasks with approaching-deadline warnings, and mark finished assignments as completed.
3. Career Skill Tracker: Explore skills to learn, select skills, set learning goals and track learning progress.

## 4. The story of use

1. Rahul has a few minutes before class and opens the app.
2. He checks his attendance percentage for each subject and overall, and sees warnings and how many classes he needs to reach 75%.
3. He taps Assignment Tracker to check tasks due today and tomorrow, see pending and overdue tasks, and mark finished work as done.
4. Before closing the app, he opens Career Skill Tracker, explores skills, picks Python programming, sets a learning goal and updates his progress.
5. He closes the app knowing his attendance status, assignment deadlines and next skill to learn.

## 5. What the app remembers

- Attendance: Subject-wise attendance records and calculated percentages (for subjects like Physics, Chemistry, Math, C Programming, Tamil, English, EG).
- Assignments: All pending and completed assignments, including subjects and due dates (such as Python Programming: Complete a program using file handling, Due: December 5; Database Management Systems: Prepare SQL queries for the lab assignment, Due: December 6; Mathematics: Complete problems on differential equations, Due: December 8).
- Career Skills: Selected skills, learning goals and progress (such as Python Programming: Learn Python fundamentals, functions, and object-oriented programming; Web Development: Learn HTML, CSS, JavaScript, and build websites; Data Structures & Algorithms (DSA): Practise problem-solving, arrays, linked lists, and sorting).

## 6. Checks

**Check 1: Attendance percentage below 75% warning**
- Start: Empty app. Open Attendance Tracker. Enter Subject `C Programming`, Total classes `20`, Classes attended `14`.
- Do: Tap Save.
- See: Shows `70%`, `Warning: Your attendance is below the required 75%.`, and `4 more classes needed`.

**Check 2: Add an assignment with due soon warning**
- Start: Empty app. Open Assignment Tracker. Enter assignment `Complete problems on differential equations`, subject `Math`, due tomorrow.
- Do: Tap Add.
- See: `Complete problems on differential equations` shows as pending with a due soon warning.

**Check 3: Add a career skill**
- Start: Empty app. Open Career Skill Tracker. Pick or enter `Python` (and select `Beginner` if asked).
- Do: Tap Add Skill.
- See: `Python` appears in the skill list (with `Beginner` and `0%` progress).

**Check 4: Save with an empty subject**
- Start: Empty app. Open Attendance Tracker. Leave Subject empty, enter Total classes `20`, Classes attended `14`.
- Do: Tap Save.
- See: Shows `Please enter subject name.` The attendance record is not saved, and the app stays open and usable.

## 7. Edge cases

- If Rahul leaves boxes empty and taps Save, the app shows a validation message (such as `Please enter subject name.`), does not create a blank record, does not display `NaN%`, and stays usable.
- If Rahul enters `0` for total classes in attendance, the app does not accept it.
- If Rahul types letters where a number goes (such as total classes), the app does not accept it.
- The maximum limit for assignments or skills must be 10.

## 8. Look and feel

Simple, helpful, reliable.

## 9. Not doing

- No login.
- No server or syncing across other devices.
- No alerts while the app is closed.
- Will not save attendance with missing or invalid values, show `NaN%`, or crash on empty or invalid input.

## 10. Later

- None yet.
