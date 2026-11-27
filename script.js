
const startButton = document.getElementById("start-button");
const homePage = document.getElementById("home-page");
const levelPage = document.getElementById("level-page");
const lessonPage = document.getElementById("lesson-page");
const lessonText = document.getElementById("lesson-text");
const levelLabel = document.getElementById("level-label");
const quizPage = document.getElementById("quiz-page");
const resultPage = document.getElementById("result-page");

const levelButtons = document.querySelectorAll(".level-button");

const quizButton = document.getElementById("quiz-button");
const nextButton = document.getElementById("next-button");

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const feedback = document.getElementById("feedback");
const finalScore = document.getElementById("final-score");
const progressBar = document.getElementById("progress-bar");
let currentQuestion = 0;
let score = 0;
let selectedLevel = "";
let questions = [];
const lessonTexts = {
    A1: "L'anxiété est une émotion. Une personne anxieuse peut avoir peur ou se sentir inquiète. Par exemple, un examen peut provoquer de l'anxiété. Respirer lentement peut aider à se calmer.",

    A2: "L'anxiété est une réaction naturelle face à une situation difficile ou inconnue. Une personne anxieuse peut avoir des difficultés à dormir ou à se concentrer. Parler avec une personne de confiance et prendre des pauses peut aider.",

    B1: "L'anxiété est une réaction émotionnelle qui apparaît souvent lorsqu'une personne anticipe un danger ou une difficulté. Elle peut provoquer des symptômes physiques, comme des tensions musculaires, et psychologiques, comme des difficultés de concentration. Pour mieux la gérer, il est utile de reconnaître ses émotions et de chercher du soutien.",

    B2: "L'anxiété constitue une réaction complexe face à une menace réelle ou anticipée. Bien qu'elle puisse parfois nous aider à nous préparer à des situations difficiles, lorsqu'elle devient excessive ou persistante, elle risque d'affecter notre qualité de vie. Le développement de stratégies d'adaptation, telles que la régulation émotionnelle et le recours au soutien social, peut contribuer à améliorer le bien-être."
};

const questionSets = {

    A1: [
        {
            question: "Comment se sent une personne anxieuse ?",
            answers: ["Calme", "Inquiète", "Affamée", "Endormie"],
            correct: 1,
            explanation: "Une personne anxieuse peut se sentir inquiète."
        },
        {
            question: "L'anxiété est-elle une émotion humaine ?",
            answers: ["Oui", "Non", "Jamais", "Seulement la nuit"],
            correct: 0,
            explanation: "Oui, tout le monde peut ressentir de l'anxiété."
        },
        {
            question: "Que peut-on faire quand on est stressé ?",
            answers: ["Respirer calmement", "Crier toujours", "Ne pas dormir", "S'isoler"],
            correct: 0,
            explanation: "La respiration calme peut aider à gérer le stress."
        }
    ],

    A2: [
        {
            question: "Dans quelle situation peut-on ressentir de l'anxiété ?",
            answers: [
                "Avant un examen",
                "En mangeant un fruit",
                "En regardant une fleur",
                "En marchant tranquillement"
            ],
            correct: 0,
            explanation: "Un examen important peut provoquer de l'anxiété."
        },
        {
            question: "Quel est un symptôme possible de l'anxiété ?",
            answers: [
                "Une meilleure vision",
                "Des difficultés de concentration",
                "Une croissance rapide",
                "Une meilleure mémoire dans tous les cas"
            ],
            correct: 1,
            explanation: "L'anxiété peut rendre la concentration difficile."
        },
        {
            question: "À qui peut-on parler lorsqu'on se sent mal ?",
            answers: [
                "À personne",
                "À un inconnu sur Internet uniquement",
                "À une personne de confiance",
                "À personne de sa famille"
            ],
            correct: 2,
            explanation: "Une personne de confiance peut offrir du soutien."
        }
    ],

    B1: [
        {
            question: "Pourquoi l'anxiété peut-elle perturber la vie quotidienne ?",
            answers: [
                "Parce qu'elle peut affecter le sommeil et la concentration",
                "Parce qu'elle améliore toujours la mémoire",
                "Parce qu'elle empêche de ressentir des émotions",
                "Parce qu'elle augmente toujours l'énergie"
            ],
            correct: 0,
            explanation: "Une anxiété intense peut affecter plusieurs aspects de la vie quotidienne."
        },
        {
            question: "Quelle stratégie peut aider à mieux gérer le stress ?",
            answers: [
                "Éviter tous ses problèmes",
                "Reconnaître ses émotions et demander du soutien",
                "Ignorer ses besoins",
                "Travailler sans faire de pauses"
            ],
            correct: 1,
            explanation: "Reconnaître ses émotions et demander du soutien sont des stratégies utiles."
        },
        {
            question: "Quelle différence existe entre le stress et l'anxiété ?",
            answers: [
                "Ils sont toujours identiques",
                "Le stress est souvent lié à une situation précise, tandis que l'anxiété peut persister",
                "L'anxiété est toujours positive",
                "Le stress ne concerne que les adultes"
            ],
            correct: 1,
            explanation: "Le stress est souvent associé à un facteur déclencheur identifiable. L'anxiété peut parfois persister même sans danger immédiat."
        }
    ],

    B2: [
        {
            question: "Pourquoi est-il important de distinguer une anxiété passagère d'une anxiété persistante ?",
            answers: [
                "Parce que toute anxiété nécessite le même traitement",
                "Parce qu'une anxiété persistante peut nécessiter un accompagnement professionnel",
                "Parce que l'anxiété disparaît toujours seule",
                "Parce que les émotions n'ont aucun effet sur la santé"
            ],
            correct: 1,
            explanation: "Une anxiété persistante qui perturbe la vie quotidienne mérite une attention particulière et peut nécessiter un accompagnement professionnel."
        },
        {
            question: "Que signifie l'expression « faire face à une situation stressante » ?",
            answers: [
                "Éviter toute responsabilité",
                "Affronter et gérer une situation difficile",
                "Aggraver volontairement un problème",
                "Oublier complètement ses émotions"
            ],
            correct: 1,
            explanation: "Faire face à une situation signifie essayer de l'affronter et de la gérer."
        },
        {
            question: "Quel rôle le soutien social peut-il jouer dans la gestion de l'anxiété ?",
            answers: [
                "Il garantit la disparition de toute anxiété",
                "Il peut aider une personne à se sentir comprise et moins isolée",
                "Il remplace systématiquement un professionnel",
                "Il empêche toutes les émotions négatives"
            ],
            correct: 1,
            explanation: "Le soutien social peut favoriser le bien-être, mais ne remplace pas un accompagnement professionnel lorsqu'il est nécessaire."
        }
    ]

};

startButton.addEventListener("click", function() {
    homePage.hidden = true;

    levelPage.hidden = false;
});


levelButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedLevel = button.textContent;

        questions = questionSets[selectedLevel];

        currentQuestion = 0;
        score = 0;

        levelPage.hidden = true;
        
        lessonText.textContent = lessonTexts[selectedLevel];
        levelLabel.textContent = "LEVEL " + selectedLevel;
        lessonPage.hidden = false;

    });

});


quizButton.addEventListener("click", function() {
    lessonPage.hidden = true;
    quizPage.hidden = false;
    showQuestion();
});

function showQuestion() {
    const question = questions[currentQuestion];
const progress = (currentQuestion / questions.length) * 100;

progressBar.style.width = progress + "%";
    questionNumber.textContent =
selectedLevel + " — Question " + (currentQuestion + 1) + " of " + questions.length;
    questionText.textContent = question.question;

    answerOptions.innerHTML = "";
    feedback.textContent = "";
    nextButton.hidden = true;

    question.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        answerOptions.appendChild(button);
    });
}

function checkAnswer(selectedAnswer) {
    const question = questions[currentQuestion];

    const buttons = answerOptions.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.disabled = true;
    });

    if (selectedAnswer === question.correct) {
        score++;
        buttons[selectedAnswer].classList.add("correct");
        feedback.textContent = "Correct! " + question.explanation;
    } else {
        buttons[selectedAnswer].classList.add("wrong");
        buttons[question.correct].classList.add("correct");

        feedback.textContent =
            "Not quite! " + question.explanation;
    }

    nextButton.hidden = false;
}

nextButton.addEventListener("click", function() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizPage.hidden = true;
    resultPage.hidden = false;

    finalScore.textContent =
        score + " / " + questions.length;
        progressBar.style.width = "100%";
}
