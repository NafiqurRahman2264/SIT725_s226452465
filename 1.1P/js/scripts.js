function changeText() {

    const texts = [
        "Welcome to SIT725",
        "JavaScript is Working!",
        "Git and GitHub",
        "Hello World!",
        "Applied Software Engineering"
    ];

    const randomNumber = Math.floor(Math.random() * texts.length);

    document.getElementById("heading").innerHTML = texts[randomNumber];

    console.log("Selected:", randomNumber);
}