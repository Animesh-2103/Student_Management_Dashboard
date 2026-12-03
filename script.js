$(function () {
  // Handle form submission and validate the entered student details.
  $("#studentForm").submit(function (e) {
    e.preventDefault(); // Stop the browser from refreshing the page.

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || !emailPattern.test(email)) {
      $("#message").css("color", "#c0392b")
        .text(name === "" ? "Please enter the student's name." : "Please enter a valid email address.");
      return;
    }

    // Create elements dynamically and insert user text safely with .text().
    let item = $("<li>").addClass("student-item");
    let info = $("<div>").addClass("student-info");
    $("<span>").addClass("student-name").text(name).appendTo(info);
    $("<span>").addClass("student-email").text(email).appendTo(info);

    $("<button>").attr("type", "button").text("Delete")
      .addClass("delete").appendTo(item);

    info.appendTo(item);
    item.appendTo("#studentList");
    $("#emptyState").remove();

    $("#message").css("color", "#16834a").text("Student added successfully!");
    $("#latestAction").text("Added");
    $("#studentCount").text($("#studentList .student-item").length);
    $("#studentForm")[0].reset();
    $("#name").focus();
  });

  // Event delegation handles Delete buttons added dynamically later.
  $("#studentList").on("click", ".delete", function () {
    $(this).closest("li").fadeOut(300, function () {
      $(this).remove();
      $("#studentCount").text($("#studentList .student-item").length);
      $("#latestAction").text("Deleted");
      if ($("#studentList .student-item").length === 0) {
        $("#studentList").append(
          $("<li>").attr("id", "emptyState").addClass("empty-state")
            .text("No students added yet. Add your first student above.")
        );
      }
    });
    $("#message").css("color", "#16834a").text("Student record deleted.");
  });

  // Hide or show the complete list with an animation.
  $("#toggle").click(function () {
    $("#studentList").slideToggle(500);
    $(this).text($(this).text() === "Hide Students" ? "Show Students" : "Hide Students");
  });
});
