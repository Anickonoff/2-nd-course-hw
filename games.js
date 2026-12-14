//all games

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

function moveToGame(params) {
  if (window.innerWidth <= 767) {
    document.getElementById("games").scrollIntoView({ behavior: "smooth" });
  } else {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
  }
}

function showGameWindow(id, style = "block") {
  const popupOverlay = document.getElementById(id);
  popupOverlay.style.display = style;
}
function hideGameWindow(id) {
  const popupOverlay = document.getElementById(id);
  popupOverlay.style.display = "none";
}

function addText(id, text) {
  let div = document.getElementById(id);
  div.innerHTML += text;
  div.scrollTop = div.scrollHeight;
}

function clearText(id) {
  let div = document.getElementById(id);
  div.innerHTML = "";
}

// Game1
let secretNumber;
let count;
function game1() {
  secretNumber = Math.floor(Math.random() * 100);
  count = 0;
}

function chkAnsverGame1() {
  let userNumber = document.getElementById("play__input1").value;
  document.getElementById("play__input1").value = "";
  let userText = '<p class="play__text">Вы ввели ' + userNumber + "</p>";
  addText("play__textfield1", userText);
  if (isNaN(Number(userNumber)) || userNumber === "") {
    addText(
      "play__textfield1",
      '<p class="play__text">Переданный параметр не является числом!</p>',
    );
  } else if (userNumber < secretNumber) {
    addText(
      "play__textfield1",
      '<p class="play__text">Загаданное число больше, попробуйте ещё раз.</p>',
    );
    count++;
  } else if (userNumber > secretNumber) {
    addText(
      "play__textfield1",
      '<p class="play__text"> Загаданное число меньше, попробуйте ещё раз.</p>',
    );
    count++;
  } else {
    count++;
    userText =
      '<p class="play__text">Поздравляю, Вы угадали число ' +
      userNumber +
      " за " +
      count +
      " " +
      endingTryWord(count) +
      "!!!</p>";
    addText("play__textfield1", userText);
    hideGameWindow("play__input1");
    hideGameWindow("play__enter1");
  }
}

function endingTryWord(a) {
  if (a > 10 && a < 20) {
    return "попыток";
  } else if (a % 10 > 1 && a % 10 < 5) {
    return "попытки";
  } else if ((a % 10 > 4 && a % 10 <= 9) || a % 10 == 0) {
    return "попыток";
  } else {
    return "попытку";
  }
}

document
  .getElementById("play__input1")
  .addEventListener("keyup", function (event) {
    event.preventDefault();
    if (event.key === "Enter") {
      document.getElementById("play__enter1").click();
    } else if (event.key === "Escape") {
      document.getElementById("play__exit1").click();
    }
  });

function game1Start() {
  hideGameWindow("play__start1");
  hideGameWindow("play__rules1");
  game1();
  showGameWindow("play__gamearea1");
  showGameWindow("play__input1", "inline");
  showGameWindow("play__enter1", "inline");
  document.getElementById("play__input1").focus();
}

function game1Stop() {
  hideGameWindow("play__window1");
  hideGameWindow("play__gamearea1");
  showGameWindow("play__rules1");
  showGameWindow("play__start1", "inline");
  clearText("play__textfield1");
  addText("play__textfield1", "Введите число!");
}

// Game2
let operationID;
let a;
let b;
let taskText;

let game2 = () => {
  operationID = Math.floor(Math.random() * 4);
  switch (operationID) {
    case 0: //сложение
      a = Math.floor(Math.random() * 50);
      b = Math.floor(Math.random() * 50);
      secretNumber = a + b;
      taskText =
        '<p class="play__text">Сколько будет ' + a + " + " + b + "?</p>";
      break;
    case 1: //вычитание
      a = Math.floor(Math.random() * 50);
      b = Math.floor(Math.random() * 50);
      secretNumber = a - b;
      taskText =
        '<p class="play__text">Сколько будет ' + a + " - " + b + "?</p>";
      break;
    case 2: //умножение
      a = Math.floor(Math.random() * 10);
      b = Math.floor(Math.random() * 10);
      secretNumber = a * b;
      taskText =
        '<p class="play__text">Сколько будет ' + a + " * " + b + "?</p>";
      break;
    case 3: //деление
      a = Math.floor(Math.random() * 100);
      b = Math.floor(Math.random() * 9) + 1;
      secretNumber = (Math.round((a / b) * 100) / 100).toFixed(2);
      taskText =
        '<p class="play__text">Сколько будет ' +
        a +
        " / " +
        b +
        " с точностью до двух знаков после запятой?</p>";
      break;
  }
  addText("play__textfield2", taskText);
};

function chkAnsverGame2() {
  let userNumber = document.getElementById("play__input2").value;
  document.getElementById("play__input2").value = "";
  let tmpUserNumber = userNumber.split("");
  if (tmpUserNumber.includes(",")) {
    tmpUserNumber[tmpUserNumber.indexOf(",")] = ".";
    userNumber = tmpUserNumber.join("");
  }
  if (isNaN(Number(userNumber)) || userNumber === "") {
    addText("play__textfield2", '<p class="play__text">Вы ввели не число!</p>');
  } else if (Number(userNumber) == secretNumber) {
    let userText =
      '<p class="play__text">Вы ввели ' +
      userNumber +
      ". И это правильный ответ!</p>";
    addText("play__textfield2", userText);
    game2();
  } else {
    let userText =
      '<p class="play__text">Вы ввели ' +
      userNumber +
      ". И это не правильный ответ.</p>";
    addText("play__textfield2", userText);
    game2();
  }
}

document
  .getElementById("play__input2")
  .addEventListener("keyup", function (event) {
    event.preventDefault();
    if (event.key === "Enter") {
      document.getElementById("play__enter2").click();
    } else if (event.key === "Escape") {
      document.getElementById("play__exit2").click();
    }
  });

function game2Start() {
  hideGameWindow("play__start2");
  hideGameWindow("play__rules2");
  game2();
  showGameWindow("play__gamearea2");
  document.getElementById("play__input2").focus();
}

function game2Stop() {
  hideGameWindow("play__window2");
  hideGameWindow("play__gamearea2");
  showGameWindow("play__rules2");
  showGameWindow("play__start2", "inline");
  clearText("play__textfield2");
}

//Game3
const game3 = () => {
  let userText = document.getElementById("play__input3").value;
  document.getElementById("play__input3").value = "";
  let addedText = '<p class="play__text">Вы ввели ' + userText + "</p>";
  addText("play__textfield3", addedText);
  let reversedUserText =
    '<p class="play__text">' + userText.split("").reverse().join("") + "</p>";
  addText("play__textfield3", reversedUserText);
};

document
  .getElementById("play__input3")
  .addEventListener("keyup", function (event) {
    event.preventDefault();
    if (event.key === "Enter") {
      document.getElementById("play__enter3").click();
    } else if (event.key === "Escape") {
      document.getElementById("play__exit3").click();
    }
  });

function game3Start() {
  hideGameWindow("play__start3");
  hideGameWindow("play__rules3");
  showGameWindow("play__gamearea3");
  document.getElementById("play__input3").focus();
}

function game3Stop() {
  hideGameWindow("play__window3");
  hideGameWindow("play__gamearea3");
  showGameWindow("play__rules3");
  showGameWindow("play__start3", "inline");
  clearText("play__textfield3");
  addText("play__textfield3", "Введите текст!");
}

//Game4

let questionNumber = 0;
let ansverNumber = 0;
const quiz = [
  {
    question: "Какой цвет небо?",
    options: ["1. Красный", "2. Синий", "3. Зеленый"],
    correctAnswer: 2,
  },
  {
    question: "Сколько дней в неделе?",
    options: ["1. Шесть", "2. Семь", "3. Восемь"],
    correctAnswer: 2,
  },
  {
    question: "Сколько у человека пальцев на одной руке?",
    options: ["1. Четыре", "2. Пять", "3. Шесть"],
    correctAnswer: 2,
  },
];

function endingQuestionWord(a) {
  if (a > 10 && a < 20) {
    return "вопросов";
  } else if (a % 10 > 1 && a % 10 < 5) {
    return "вопроса";
  } else if ((a % 10 > 4 && a % 10 <= 9) || a % 10 == 0) {
    return "вопросов";
  } else {
    return "вопрос";
  }
}

function game4() {
  questionNumber = 0;
  ansverNumber = 0;
  fillQuizField(questionNumber);
}

function fillQuizField(numberQuestion) {
  clearText("play__textfield4");
  let textQuestion =
    "<p class='quiz__question'>" + quiz[numberQuestion].question + "</p>";
  addText("play__textfield4", textQuestion);
  let textAnsver = "<div class='quiz__ansvers'>\n";
  quiz[numberQuestion].options.forEach((el, index) => {
    textAnsver +=
      "<div class='quiz__ansver' onclick='chkAnsver4(this)'>" + el + "</div>\n";
  });
  textAnsver += "</div>\n";
  addText("play__textfield4", textAnsver);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function chkAnsver4(el) {
  el.style.backgroundColor = "#88ba87";
  if (
    quiz[questionNumber].options.indexOf(el.textContent) + 1 ===
    quiz[questionNumber].correctAnswer
  ) {
    ansverNumber++;
  }
  questionNumber++;
  await sleep(2000);
  if (questionNumber < quiz.length) {
    fillQuizField(questionNumber);
  } else {
    //результат
    clearText("play__textfield4");
    let text =
      "<p class='quiz__question'>Вопросы закончились. Вы ответили верно на " +
      ansverNumber +
      " " +
      endingQuestionWord(ansverNumber) +
      " из " +
      questionNumber +
      ".</p>";
    addText("play__textfield4", text);
  }
}

function game4Start() {
  hideGameWindow("play__start4");
  hideGameWindow("play__rules4");
  showGameWindow("play__gamearea4");
  game4();
}

function game4Stop() {
  hideGameWindow("play__window4");
  hideGameWindow("play__gamearea4");
  showGameWindow("play__rules4");
  showGameWindow("play__start4", "inline");
  clearText("play__textfield4");
}

//Game5

const carouselPc = document.getElementById("pcchoose");
const carouselUser = document.getElementById("userchoose");
const enterBtn5 = document.getElementById("play__enter5");
const Pc = {};
const User = {};
let pcSpinTimer = null;
let pcStopTimer = null;
let pcResultTimer = null;
let isUserChoiceLocked = false;

function setUserChoiceLocked(locked) {
  isUserChoiceLocked = locked;
  if (enterBtn5) {
    enterBtn5.disabled = locked;
  }
}

Pc.slides = carouselPc.querySelectorAll(".stone__element");
User.slides = carouselUser.querySelectorAll(".stone__element");

//Функция для плавного перемещения элементов в карусели или мгновенного сдвига к противоположному краю списка элементов для имитации циклической прокрутки
function goToSlide(obj, index, instant = false) {
  obj.slides.forEach((slide, i) => {
    if (instant) {
      slide.style.transition = "none";
    } else {
      slide.style.transition = "transform 0.3s ease-in-out";
    }
    if (Math.ceil(index) === i) {
      slide.style.transform = `translateY(${100 * -index}%)`;
      slide.style.opacity = 1;
    } else {
      slide.style.transform = `translateY(${100 * -index}%) scale(0.7)`;
      slide.style.opacity = 0.5;
    }
  });
}

//Функции прокручивания на один элемент вперёд и назад
function moveStep(obj, dir = 1) {
  const step = Math.sign(dir);
  if (!step || obj.isMoving || !Number.isFinite(obj.currentIndex)) return;

  const nextIndex = obj.currentIndex + step;
  let wrappedIndex = nextIndex;

  if (nextIndex > 3) {
    wrappedIndex -= 3;
  } else if (nextIndex < 1) {
    wrappedIndex += 3;
  }

  const slide = obj.slides[0];
  let transition;

  function cleanupStep() {
    slide.removeEventListener("transitionend", finishStep);
    slide.removeEventListener("transitioncancel", finishStep);
    obj.cancelStep = null;
    obj.isMoving = false;
  }

  function finishStep(event) {
    if (
      event &&
      (event.target !== slide || event.propertyName !== "transform")
    ) {
      return;
    }
    if (transition?.pending || transition?.playState === "running") return;

    if (wrappedIndex !== nextIndex && obj.currentIndex === wrappedIndex) {
      goToSlide(obj, wrappedIndex, true);
      void getComputedStyle(slide).transform;
    }

    cleanupStep();
  }

  obj.isMoving = true;
  obj.cancelStep = cleanupStep;
  obj.currentIndex = wrappedIndex;

  slide.addEventListener("transitionend", finishStep);
  slide.addEventListener("transitioncancel", finishStep);
  goToSlide(obj, nextIndex);

  transition = slide
    .getAnimations()
    .find((animation) => animation.transitionProperty === "transform");

  if (!transition || transition.playState === "finished") finishStep();
}

//Определение элемента карусели компьютером путём циклическим вращением в случайном интервале времени
function runPcchouse() {
  const spinDuration = Math.floor(Math.random() * 1000 + 5000);
  pcSpinTimer = setInterval(() => {
    moveStep(Pc);
  }, 335);
  pcStopTimer = setTimeout(() => {
    clearInterval(pcSpinTimer);
    pcSpinTimer = null;
    pcStopTimer = null;
  }, spinDuration);
}

//Прокрутка выбора пользователя
function userMove(delta) {
  if (isUserChoiceLocked || moveInProgress) return;
  moveInProgress = true;
  moveStep(User, delta);
  setTimeout(function () {
    moveInProgress = false;
  }, 310);
}

//Прокрутка мышью для выбора
let moveInProgress = false;
carouselUser.addEventListener("wheel", function (event) {
  event.preventDefault();
  userMove(event.deltaY);
});

//Прокрутка пальцем для выбора
let touchstartY = 0;
let touchendY = 0;

carouselUser.addEventListener("touchstart", (e) => {
  touchstartY = e.changedTouches[0].screenY;
});

carouselUser.addEventListener("touchmove", (e) => {
  e.preventDefault();
});

carouselUser.addEventListener("touchend", (e) => {
  touchendY = e.changedTouches[0].screenY;
  userMove(touchstartY - touchendY);
});

//Прокрутка стрелками клавиатуры для выбора
document.addEventListener("keydown", (event) => {
  if (event.key.includes("Arrow")) {
    event.preventDefault();
    const key = event.key;
    switch (key) {
      case "ArrowUp":
      case "ArrowLeft":
        userMove(-1);
        break;
      case "ArrowDown":
      case "ArrowRight":
        userMove(1);
        break;
    }
  }
});

function game5Again() {
  hideGameWindow("pcchoose");
  hideGameWindow("stone__result");
  setUserChoiceLocked(false);
}

//Определение победителя по значениям currentIndex
function choosingWinner() {
  clearText("stone__result");
  let buttonCode =
    "<button id='stone__moreGame' class='play__button' onclick='game5Again();'>Ещё раз!</button>";
  switch (User.currentIndex - Pc.currentIndex) {
    case 3:
    case 0: {
      addText("stone__result", "Ничья");
      break;
    }
    case -1:
    case 2: {
      addText("stone__result", "Победа!!!");
      break;
    }
    case 1:
    case -2: {
      addText("stone__result", "Проиграл...");
      break;
    }
    default:
      console.log(User.currentIndex - Pc.currentIndex);
      break;
  }
  showGameWindow("stone__result", "flex");
  addText("stone__result", buttonCode);
}

function game5() {
  //Стартовое положение
  setUserChoiceLocked(false);
  Pc.currentIndex = 1.5;
  User.currentIndex = 1.5;
  goToSlide(Pc, Pc.currentIndex);
  goToSlide(User, User.currentIndex);
}

//Выбор компьютера и определение победителя
async function pcBet() {
  if (isUserChoiceLocked || pcResultTimer !== null) return;
  setUserChoiceLocked(true);
  showGameWindow("pcchoose", "flex");
  runPcchouse();
  pcResultTimer = setTimeout(() => {
    pcResultTimer = null;
    choosingWinner();
  }, 6000);
}

function game5Start() {
  hideGameWindow("play__start5");
  hideGameWindow("play__rules5");
  showGameWindow("play__gamearea5");
  game5();
}

function game5Stop() {
  clearInterval(pcSpinTimer);
  clearTimeout(pcStopTimer);
  clearTimeout(pcResultTimer);
  pcSpinTimer = null;
  pcStopTimer = null;
  pcResultTimer = null;
  setUserChoiceLocked(false);
  for (const obj of [User, Pc]) {
    obj.cancelStep?.();
    obj.currentIndex = undefined;
  }
  hideGameWindow("stone__result");
  clearText("stone__result");
  hideGameWindow("play__window5");
  hideGameWindow("play__gamearea5");
  hideGameWindow("pcchoose");
  showGameWindow("play__rules5");
  showGameWindow("play__start5", "inline");
}

//Game6

const changeBgColor = (num = 2105383) => {
  if (isNaN(Number(num)) || num === "") {
    console.log("Переданный параметр не является числом");
    return;
  } else if (num < 0 || num > 16777216) {
    console.log("Заданное число вне диапазона");
    return;
  }
  const body = document.querySelector("body");
  let num16 = num.toString(16);
  body.style.backgroundColor = "#" + num16;
  clearText("play__textfield6");
  addText("play__textfield6", "Текущий цвет: #" + num16);
  document.querySelector("#play__textfield6").style.color = "#" + num16;
};

function game6() {
  const randomColor = Math.floor(Math.random() * 16777216);
  changeBgColor(randomColor);
}

function game6Start() {
  hideGameWindow("play__start6");
  hideGameWindow("play__rules6");
  showGameWindow("play__gamearea6");
}

function game6Stop() {
  hideGameWindow("play__window6");
  hideGameWindow("play__gamearea6");
  showGameWindow("play__rules6");
  showGameWindow("play__start6", "inline");
}
