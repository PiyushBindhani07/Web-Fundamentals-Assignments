document.getElementById("saveBtn").addEventListener("click", () => {

    const name = document.getElementById("studentNameInput").value;

    if (name.trim() !== "") {
        localStorage.setItem("studentName", name);

        document.getElementById("message").innerText =
            "Student name saved successfully!";
    } else {
        document.getElementById("message").innerText =
            "Please enter a valid name.";
    }

});