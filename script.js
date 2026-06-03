function playMusic() {
    const music = document.getElementById("music");

    music.play()
        .then(() => {
            console.log("Music playing");
        })
        .catch(err => {
            console.log(err);
        });
}

function showSecret() {
    const secret = document.getElementById("secret");

    if(secret.style.display === "block"){
        secret.style.display = "none";
    } else {
        secret.style.display = "block";
    }
}