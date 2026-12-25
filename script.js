function showMessage() {
    document.getElementById("surprise").style.display = "block";
}

function openLetter() {
    const envelope = document.querySelector(".envelope");
    const letter = document.getElementById("letter");

    envelope.classList.add("open");
    letter.style.display = "block";
}
