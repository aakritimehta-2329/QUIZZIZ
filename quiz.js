
var answers = ["q1a", "q2b", "q3c", "q4c", "q5b"];

function submitQuiz() {

    var score = 0;

    if (document.getElementById("q1a").checked) {
        score++;
    }

    if (document.getElementById("q2b").checked) {
        score++;
    }

    if (document.getElementById("q3c").checked) {
        score++;
    }

    if (document.getElementById("q4c").checked) {
        score++;
    }

    if (document.getElementById("q5b").checked) {
        score++;
    }

    document.getElementById("result").style.display = "block";

    document.getElementById("score").innerHTML =
    score + " / 5";

    if (score == 5) {
        document.getElementById("message").innerHTML =
        "Excellent! Perfect Score! 💯";
    }

    else if (score >= 3) {
        document.getElementById("message").innerHTML =
        "Great Job! Keep Learning! 👌";
    }

    else {
        document.getElementById("message").innerHTML =
        "Good Try! Practice Makes Perfect! 👍";
    }

    document.getElementById("restart").style.display = "inline";

}


function restartQuiz() {

    document.querySelector("form").reset();

    document.getElementById("result").style.display = "none";

    document.getElementById("restart").style.display = "none";

}
