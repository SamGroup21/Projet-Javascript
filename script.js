// Instruction 2: Créer un tableau d'objets JavaScript
const quizData = [
    {
        question: "Comment on appelle la premiere enfant de ta soeur ?",
        options: ["neveux", "cousin", "cousine", "belle soeur"],
        answer: "neveux"
    },
    {
        question: "Que signifie HTML en toute lettre",
        options: ["Hypertext margin", "Hypertext Markup Language", "leading machine", "hupertext language margin"],
        answer: "Hypertext Markup Language"
    },
    {
        question: "Le programme de talent for startup est fonctionnel dans combien de pays africains??",
        options: ["12", "13", "15", "11"],
        answer: "1"
    }
];

// 1. Récupération des éléments du DOM (DOM Manipulation)

const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const finalScoreEl = document.getElementById('final-score');
const scoreAreaEl = document.getElementById('score-area');


// 2. Variables d'état du quiz

let currentQuestionIndex = 0;
let score = 0;


// 3. Fonction pour démarrer/réinitialiser le quiz

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Suivant";
    scoreAreaEl.style.display = 'none'; // Cache l'affichage du score final
    loadQuestion();
}


// 4. Fonction pour afficher la question et ses options (Instruction 3)

function loadQuestion() {
    // Nettoyer l'affichage précédent
    optionsContainerEl.innerHTML = '';
    nextButton.disabled = true; // Désactiver le bouton Suivant tant qu'aucune réponse n'est sélectionnée

    // Charger la question actuelle
    const currentQuestion = quizData[currentQuestionIndex];
    questionTextEl.textContent = `Question ${currentQuestionIndex + 1}: ${currentQuestion.question}`;

    // Boucle pour créer les boutons d'options
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        
        // Ajouter l'événement 'click' à chaque bouton
        button.addEventListener('click', () => selectAnswer(button, currentQuestion.answer));
        
        optionsContainerEl.appendChild(button);
    });
}

// 5. Fonction appelée lors du clic sur une option (Instruction 3)
function selectAnswer(selectedButton, correctAnswer) {
    // Empêcher de cliquer sur d'autres boutons
    Array.from(optionsContainerEl.children).forEach(button => {
        button.disabled = true;
    });

    const selectedAnswer = selectedButton.textContent;
    const isCorrect = selectedAnswer === correctAnswer;

    // Mise à jour du score et du style (Conditions)
    if (isCorrect) {
        score++;
        selectedButton.classList.add('correct');
    } else {
        selectedButton.classList.add('incorrect');
        // Afficher la bonne réponse en vert (Optionnel)
        Array.from(optionsContainerEl.children).forEach(button => {
            if (button.textContent === correctAnswer) {
                button.classList.add('correct');
            }
        });
    }

    nextButton.disabled = false; // Permettre de passer à la question suivante
}

// 6. Fonction pour passer à l'étape suivante

function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        // Il reste des questions
        loadQuestion();
    } else {
        // Fin du quiz (Instruction 4)
        showScore();
    }
}


// 7. Fonction pour afficher le score final (Instruction 4)

function showScore() {
    // Masquer les questions/options
    questionTextEl.textContent = "Quiz terminé !";
    optionsContainerEl.innerHTML = '';
    
    // Afficher le score
    finalScoreEl.textContent = `Votre score final est : ${score} sur ${quizData.length}`;
    scoreAreaEl.style.display = 'block';

    // Proposer de recommencer
    nextButton.innerHTML = "Recommencer le Quiz";
    nextButton.disabled = false;
}


// 8. Événement pour le bouton "Suivant"

nextButton.addEventListener('click', () => {
    if (currentQuestionIndex < quizData.length) {
        // Si on est en cours de quiz, passer à la question suivante
        handleNextButton();
    } else {
        // Si on est à la fin, recommencer
        startQuiz();
    }
});


// 9. Démarrer le quiz au chargement de la page
startQuiz();