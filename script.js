const zeichen = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

const anzeige = document.getElementById("passwort-anzeige");
const button = document.getElementById("generieren");

button.addEventListener("click", function() {
    
    let password = "";
    const laenge = 12;

    for (let i = 0; i < laenge; i++) {
        const zufallsIndex = Math.floor(Math.random() * zeichen.length);
        password += zeichen[zufallsIndex];
    }

    anzeige.textContent = password;
});
