// Quiz questions array
const quizQuestions = [
    { question: "What is the capital of France?", answer: "paris" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "What is 5 + 7?", answer: "12" },
    { question: "Who is President of Russia?", answer: "vladimir putin" },
    { question: "Which language is used for web development?", answer: "javascript" }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take answer input
        const userAnswer = prompt(quizQuestions[i].question);

        // Normalize input
        if (userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
            
            // Increase score
            score++;
            alert("Correct!");

        } else {
            alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
        }
    }

    // Show final score
    alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Start Quiz
runQuiz();
