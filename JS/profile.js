const saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", () => {
  const name = document.getElementById("nameInput").value;
  const email = document.getElementById("emailInput").value;
  const college = document.getElementById("collegeInput").value;
  const bio = document.getElementById("bioInput").value;

  alert("Profile Updated Successfully 🎉");

  console.log("Saved Data:", {
    name,
    email,
    college,
    bio,
  });
});
