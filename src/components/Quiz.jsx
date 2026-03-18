// Ye file me saare quiz questions ka data rakha h
// HandlClick function idhar bnayge -> ise accept in queslist in main function

import React, { useState } from "react";
import QuestionList from "./QuestionList";
import Result from "./Result"; // result component import

function Quiz() {

  // Quiz questions ka data
// Interview related questions for HTML, CSS, JavaScript, React

const questions = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "Hyper Transfer Markup Language"
    ],
    answer: "Hyper Text Markup Language",
  },

  {
    id: 2,
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<h>"],
    answer: "<a>",
  },

  {
    id: 3,
    question: "Which HTML tag is used to display an image?",
    options: ["<image>", "<img>", "<picture>", "<src>"],
    answer: "<img>",
  },

  {
    id: 4,
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "text-color", "color", "font-style"],
    answer: "color",
  },

  {
    id: 5,
    question: "Which CSS property controls the space inside an element?",
    options: ["margin", "padding", "border", "spacing"],
    answer: "padding",
  },

  {
    id: 6,
    question: "Which CSS property is used to make layout flexible?",
    options: ["flexbox", "display:flex", "position:flex", "layout:flex"],
    answer: "display:flex",
  },

  {
    id: 7,
    question: "Which CSS property is used to change background color?",
    options: ["background-style", "bgcolor", "background-color", "color"],
    answer: "background-color",
  },

  {
    id: 8,
    question: "Which JavaScript keyword is used to declare a variable?",
    options: ["var", "let", "const", "All of these"],
    answer: "All of these",
  },

  {
    id: 9,
    question: "Which method converts JSON into a JavaScript object?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.toObject()"
    ],
    answer: "JSON.parse()",
  },

  {
    id: 10,
    question: "Which function is used to print something in console?",
    options: [
      "console.print()",
      "console.log()",
      "print.console()",
      "log.console()"
    ],
    answer: "console.log()",
  },

  {
    id: 11,
    question: "Which JavaScript method is used to select an element by id?",
    options: [
      "querySelector()",
      "getElementById()",
      "getElement()",
      "selectById()"
    ],
    answer: "getElementById()",
  },

  {
    id: 12,
    question: "Which JavaScript method is used to add an element at the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },

  {
    id: 13,
    question: "Which hook is used to manage state in React?",
    options: ["useState", "useEffect", "useRef", "useContext"],
    answer: "useState",
  },

  {
    id: 14,
    question: "Which hook is used for side effects in React?",
    options: ["useEffect", "useState", "useMemo", "useReducer"],
    answer: "useEffect",
  },

  {
    id: 15,
    question: "What is JSX in React?",
    options: [
      "Java Syntax Extension",
      "JavaScript XML",
      "JavaScript Extension",
      "JSON XML"
    ],
    answer: "JavaScript XML",
  },

  {
    id: 16,
    question: "Which command is used to create a React app with Vite?",
    options: [
      "npm create vite@latest",
      "npm create react",
      "npm start react",
      "react create app"
    ],
    answer: "npm create vite@latest",
  },

  {
    id: 17,
    question: "Which prop is used to pass data from parent to child in React?",
    options: ["state", "props", "data", "context"],
    answer: "props",
  },

  {
    id: 18,
    question: "Which React hook is used to reference DOM elements?",
    options: ["useState", "useRef", "useEffect", "useDOM"],
    answer: "useRef",
  },

  {
    id: 19,
    question: "Which attribute is used in JSX instead of class?",
    options: ["className", "class", "cssClass", "styleClass"],
    answer: "className",
  },

  {
    id: 20,
    question: "Which method is used to render React components to the DOM?",
    options: [
      "ReactDOM.render()",
      "React.render()",
      "renderDOM()",
      "DOM.render()"
    ],
    answer: "ReactDOM.render()",
  },
];

  // Ek time par ek hi ques display hoga
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // User ne konsa option choose kiya
  const [currentAnswer, setCurrentAnswer] = useState(null);

  // Score show
  const [score, setScore] = useState(0);  //in handelClick

  // quiz finish check
  const [quizFinished, setQuizFinished] = useState(false);

  // Option click hone par ye function chalega
  const handelClick = (option) => {
    setCurrentAnswer(option);

      if(option === questions[currentQuestionIndex].answer){  //score right h to score + 1hojyga and display in score niche
        setScore(score + 1)
      }
      };

  // next ques update
  const handelNextQuest = () => {

    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer(null);
    }
    else{
      // jab last question khatam ho jaye
      setQuizFinished(true);
    }
  };

  // restart quiz function
  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setCurrentAnswer(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <>
  {/* Last me jab sb ques khtm , last me show Score*/}

 {quizFinished ? 
  <Result 
    score={score}
    totalQuestions={questions.length}
    restartQuiz={restartQuiz}
  />
 :
  <div>
      <QuestionList

        // current question ka text
        question={questions[currentQuestionIndex].question}

        // current question ke options
        options={questions[currentQuestionIndex].options}

        // option click function
        handelClick={handelClick}

        // konsa option user ne select kiya
        currentAnswer={currentAnswer}

        // correct answer konsa hai
        correctAnswer={questions[currentQuestionIndex].answer}

        // next button function
        nextQuestion={handelNextQuest}
      />
      </div>}
 
    </>
    
  );
}

export default Quiz;


// Question likhe, then display k lie useState , questionlist me props paas , use accept krege queslist