STUDENT MANAGEMENT DASHBOARD - MINI PROJECT

Files:
1. index.html - Page structure and form.
2. style.css - Design and responsive layout.
3. script.js - jQuery validation, adding, deleting and hiding records.

HOW TO RUN IN VS CODE:
1. Extract the ZIP file.
2. Open the Student_Management_Dashboard folder in Visual Studio Code.
3. Install the "Live Server" extension if it is not already installed.
4. Right-click index.html and choose "Open with Live Server".
5. The dashboard opens in your browser.

Internet is required to load jQuery from the CDN.

FEATURES:
- Enter student name and email.
- Validate name and email before adding.
- Dynamically add student records.
- Delete individual records with fadeOut animation.
- Hide/show the student list with slideToggle.
- Display success and error messages.
- Update the total student count.

JQUERY CONCEPTS USED:
- Selectors: $(), #id
- Events: submit(), click(), on()
- Form methods: val(), trim(), preventDefault()
- HTML manipulation: append(), text(), remove()
- DOM traversing: closest()
- Effects: fadeOut(), slideToggle()
- CSS manipulation: css()
- Event delegation: on("click", ".delete", ...)

Note: Records are stored in the current browser page only. Refreshing the page clears them.
