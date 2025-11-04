document
  .getElementById("userform")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const city = document.querySelector("select").value;
    const gender =
      document.querySelector('input[name="gender"]:checked')?.value ||
      "Not selected";
    const isChecked = document.getElementById("checkBox").checked;

    const formData = {
      firstname: document.getElementById("firstName").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
      number: document.getElementById("number").value,
      Date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      File: document.getElementById("file").value,
      telephone: document.getElementById("telephone").value,
      messege: document.getElementById("messege").value,
      city: city,
      gender: gender,
      check: isChecked,
    };
    console.log("submited form data:", formData);
  });
