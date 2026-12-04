import { quizCatalog } from "./quiz-catalog.js";

// --- Etat global de l'application ---
let index = 0;
let score = 0;
let isAnswerLocked = false; // Empêche de cliquer plusieurs fois de suite sur une réponse
let correctAnswersIndex = null; // Stocke l'index de la bonne réponse dans la liste affichée
let quizSize = 5;

// --- Configuration des thèmes et de la session active ---
const selectedTopicIds = quizCatalog
  .flatMap((subject) => subject.topics ?? [])
  .filter((topic) => topic.label === "Automatismes")
  .map((topic) => topic.id);

if (selectedTopicIds.length === 0) {
  const firstAvailableId = quizCatalog
    .flatMap((subject) => subject.topics ?? [])
    .find((topic) => Boolean(topic?.id))?.id;
  if (firstAvailableId) {
    selectedTopicIds.push(firstAvailableId);
  }
}

const quiz = [];

// --- Eléments du DOM ---
const mainContainer = document.querySelector(".main-container");
const questionPara = document.getElementById("question");
const questionSlot = document.getElementById("question-slot");
const answersList = document.getElementById("answers-list");
const resultPara = document.getElementById("result-para");
const reviewQuizList = document.getElementById("review-quiz-list");
const reviewQuizBtn = document.getElementById("review-quiz-btn");
const restartBtn = document.getElementById("restart-btn");
const paramsBtn = document.getElementById("params-btn");
const paramsModal = document.getElementById("params-modal");
const paramsForm = document.getElementById("params-form");
const quizSizeParamGroup = document.getElementById("quiz-size-params-group");
const topicsParamGroup = document.getElementById("topics-params-group");
const closeModalBtn = document.getElementById("close-modal-btn");

/**
 * Génère un nombre entier aléatoire compris entre 0 (inclus) et max (exclu)
 */
function getRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

/**
 * Fonction pour ajouter plusieurs attributs d'un coup
 * @param {HTMLElement} element
 * @param {Object} attributes
 */
function setAttributes(element, attributes) {
  if (!element || typeof attributes !== "object" || attributes === null) return;

  for (const [key, value] of Object.entries(attributes)) {
    if (value !== null && value !== undefined) {
      element.setAttribute(key, value);
    }
  }
}

/**
 * Chargement des questions correspondant aux sujets choisis
 */
async function loadSelectedQuestions() {
  const topicsById = new Map();

  for (const category of quizCatalog) {
    for (const topic of category.topics ?? []) {
      if (topic.id && topic.file) {
        topicsById.set(topic.id, topic.file);
      }
    }
  }

  const topicFiles = selectedTopicIds
    .map((id) => topicsById.get(id))
    .filter((file) => typeof file === "string" && file.length > 0);

  const loadedSelectedQuestions = [];

  for (const topicFile of topicFiles) {
    const response = await fetch(topicFile);
    if (!response.ok) {
      throw new Error(`Erreur de chargement ${topicFile} : ${response.status}`);
    }
    loadedSelectedQuestions.push(await response.json());
  }

  return loadedSelectedQuestions.flat();
}

/**
 * Création dynamique du formulaire pour choisir les paramètres du quiz
 * (nombre de questions & thème(s))
 */
function createParamsForm() {
  // Nombre de questions (taille du quiz)
  const numberOfQuestions = [5, 10, 20];

  numberOfQuestions.forEach((element) => {
    let label = document.createElement("label");
    let input = document.createElement("input");
    label.textContent = element + " questions";
    label.classList.add("questions-group");
    setAttributes(input, {
      type: "radio",
      name: "size",
      value: element,
    });

    if (element == quizSize) {
      input.checked = true;
    }

    label.insertAdjacentElement("afterbegin", input);

    quizSizeParamGroup.insertAdjacentElement("beforeend", label);
  });

  // Choix des sujets (topics)
  quizCatalog.forEach((element) => {
    let divCategoryGroup = document.createElement("div");
    divCategoryGroup.classList.add("category-group");

    let h3 = document.createElement("h3");
    h3.textContent = element.label;

    let divCheckboxGroup = document.createElement("div");
    divCheckboxGroup.classList.add("checkbox-group");

    divCategoryGroup.insertAdjacentElement("afterbegin", h3);
    divCategoryGroup.insertAdjacentElement("beforeend", divCheckboxGroup);
    topicsParamGroup.insertAdjacentElement("beforeend", divCategoryGroup);

    element.topics.forEach((topic) => {
      let labelTopic = document.createElement("label");
      labelTopic.textContent = topic.label;

      let inputTopic = document.createElement("input");
      setAttributes(inputTopic, {
        type: "checkbox",
        name: "topic",
        value: topic.id,
      });

      if (selectedTopicIds.includes(topic.id)) {
        inputTopic.checked = true;
      }

      labelTopic.insertAdjacentElement("afterbegin", inputTopic);
      divCheckboxGroup.insertAdjacentElement("beforeend", labelTopic);
    });
  });
}

/**
 * Génère une session de quiz aléatoire en fonction de la taille choisie
 * et des sujets sélectionnés par l'utilisateur
 */
async function generateQuiz() {
  const allQuestions = await loadSelectedQuestions();

  if (allQuestions.length === 0) {
    throw new Error("Aucune question n'est disponible sur ce sujet.");
  }

  // Mélange aléatoire avec la méthode de Fisher Yates
  for (let i = allQuestions.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let k = allQuestions[i];
    allQuestions[i] = allQuestions[j];
    allQuestions[j] = k;
  }

  return allQuestions.slice(0, quizSize).map((question) => ({ ...question }));
}

/**
 * Réinitialise l'état du jeu pour lancer une nouvelle partie
 */
async function restart() {
  try {
    const newQuiz = await generateQuiz();
    quiz.splice(0, quiz.length, ...newQuiz);

    index = 0;
    score = 0;
    isAnswerLocked = false;

    questionPara.textContent = "";
    answersList.textContent = "";
    mainContainer.classList.remove("is-result");
    questionSlot.classList.remove("hidden");
    answersList.classList.remove("hidden");
    reviewQuizList.innerHTML = "";
    reviewQuizList.classList.add("hidden");
    resultPara.innerHTML = "";
    resultPara.classList.add("hidden");
    reviewQuizBtn.classList.add("hidden");
    restartBtn.classList.add("hidden");

    displayQuestion(index);
    displayAnswers(index);
  } catch (error) {
    console.error("Erreur lors du lancement du quiz : ", error);
    questionPara.textContent = "Impossible de charger les questions.";
  }
}

/**
 * Affihce le récapitulatif complet de la partie (correction détaillée)
 */
function showAnswers() {
  reviewQuizList.textContent = "";

  for (let i = 0; i < quiz.length; i++) {
    const liReview = document.createElement("li");
    const pQuestion = document.createElement("p");
    const pRightAnswer = document.createElement("p");

    liReview.classList.add("review-item");

    if (quiz[i].answered === "correct") {
      liReview.classList.add("correct");
    } else {
      liReview.classList.add("incorrect");
    }

    pQuestion.classList.add("review-question");
    pQuestion.innerHTML = quiz[i].question;
    pRightAnswer.innerHTML = `Bonne réponse : ${quiz[i].right}`;

    liReview.append(pQuestion, pRightAnswer);
    reviewQuizList.append(liReview);
  }

  reviewQuizList.classList.remove("hidden");
  resultPara.classList.add("hidden");
  reviewQuizBtn.classList.add("hidden");
}

/**
 * Gère la logique lorsqu'un utilisateur clique sur une proposition de réponse
 */
function selectAnswer() {
  if (isAnswerLocked) return;

  isAnswerLocked = true;
  this.classList.add("pressed");

  // Vérifie si l'index de la réponse cliquée correspond à la bonne réponse
  if (Number(this.dataset.answerIndex) === correctAnswersIndex) {
    this.classList.add("right");
    quiz[index].answered = "correct";
    score++;
  } else {
    this.classList.add("wrong");
    quiz[index].answered = "incorrect";
  }

  // Passage à la question suivante ou à la fin du jeu
  setTimeout(() => {
    index++;

    if (index < quiz.length) {
      displayQuestion(index);
      answersList.textContent = "";
      displayAnswers(index);
      isAnswerLocked = false;
    } else {
      questionPara.textContent = "";
      answersList.textContent = "";
      questionSlot.classList.add("hidden");
      answersList.classList.add("hidden");
      mainContainer.classList.add("is-result");
      resultPara.innerText = `Votre score : ${score} sur ${quiz.length}`;
      resultPara.classList.remove("hidden");
      reviewQuizBtn.classList.remove("hidden");
      restartBtn.classList.remove("hidden");
    }
  }, 150);
}

/**
 * Affiche la question courante dans le DOM
 */
function displayQuestion(questionIndex) {
  questionPara.innerHTML = quiz[questionIndex].question;
}

/**
 * Mélange la bonne réponse et les mauvaises réponses de manière aléatoire,
 * puis les affiche sous forme de liste cliquable.
 */
function displayAnswers(questionIndex) {
  const wrongAnswers = quiz[questionIndex].wrong;
  const totalAnswersCount = wrongAnswers.length + 1;
  const randomNumber = getRandomNumber(totalAnswersCount);

  correctAnswersIndex = randomNumber;

  // Insère la bonne réponse à une position aléatoire parmi les mauvaises réponses
  const answers = wrongAnswers.toSpliced(
    randomNumber,
    0,
    quiz[questionIndex].right,
  );

  for (let i = 0; i < answers.length; i++) {
    const li = document.createElement("li");
    li.classList.add("answers-list-li");

    const button = document.createElement("button");

    button.type = "button";
    button.classList.add("answer-option");

    button.innerHTML = answers[i];
    button.dataset.answerIndex = i;

    button.addEventListener("click", selectAnswer);

    li.appendChild(button);
    answersList.appendChild(li);
  }
}

// ===========================================
// GESTION DES EVENEMENTS (EventListeners)
// ===========================================

// Gestion de la modale pour les paramètres du quiz
paramsBtn.addEventListener("click", () => {
  // 1. Application visuelle au formulaire de l'état réel des paramètres du quiz
  // Pour le nombre de questions
  const sizeRadios = paramsForm.querySelectorAll("input[name='size']");
  sizeRadios.forEach((radio) => {
    radio.checked = Number(radio.value) === quizSize;
  });

  // Pour le(s) thème(s)

  const topicCheckboxes = paramsForm.querySelectorAll('input[name="topic"]');
  topicCheckboxes.forEach((checkbox) => {
    checkbox.checked = selectedTopicIds.includes(checkbox.value);
  });

  // 2. Ouverture de la modale
  paramsModal.showModal();
});

closeModalBtn.addEventListener("click", () => {
  paramsModal.close();
});

paramsForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(paramsForm);
  const selectedSize = formData.get("size");
  const selectedTopics = formData.getAll("topic");

  // Validation : s'assurer qu'au moins un thème est coché
  if (selectedTopics.length === 0) {
    alert("Veuillez sélectionner au moins un sujet !");
    return;
  }

  quizSize = Number(selectedSize);

  // Met à jour dynamiquement les thèmes actifs du quiz
  selectedTopicIds.splice(0, selectedTopicIds.length, ...selectedTopics);

  paramsModal.close();
  restart();
});

reviewQuizBtn.addEventListener("click", showAnswers);
restartBtn.addEventListener("click", restart);

// --- Initialisation de l'application au chargement ---
async function initApp() {
  const newQuiz = await generateQuiz();
  quiz.push(...newQuiz);
  resultPara.classList.add("hidden");
  reviewQuizList.classList.add("hidden");
  reviewQuizBtn.classList.add("hidden");
  restartBtn.classList.add("hidden");

  createParamsForm();

  try {
    await generateQuiz();
    displayQuestion(index);
    displayAnswers(index);
  } catch (error) {
    console.error("Erreur lors de l'initialisation du quiz : ", error);
    questionPara.textContent = "Erreur lors du chargement du quiz.";
  }
}

initApp();

// --- Enregistrement du Service Worker (PWA) ---
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then((registration) => {
        console.log(
          "ServiceWorker enregistré avec succès, scope : ",
          registration.scope,
        );

        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;

          if (!newWorker) return;

          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              showUpdateBanner(newWorker);
            }
          });
        });

        if (registration.waiting && navigator.serviceWorker.controller) {
          showUpdateBanner(registration.waiting);
        }
      })
      .catch((error) => {
        console.error("Echec de l'enregistrement du ServiceWorker : ", error);
      });
  });

  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

// Affiche la bannière de mise à jour et gère le clic de l'utilisateur
function showUpdateBanner(worker) {
  const updateBanner = document.getElementById("update-banner");
  const updateBtn = document.getElementById("update-btn");

  if (updateBanner) {
    updateBanner.classList.remove("hidden");

    updateBtn.addEventListener("click", () => {
      worker.postMessage({ type: "SKIP_WAITING" });
    });
  }
}
