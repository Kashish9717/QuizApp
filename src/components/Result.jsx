/*
Result.jsx

=> Quiz khatam hone ke baad score show karega
=> restart button se quiz fir se start ho sakta hai
*/

import React from "react";

function Result({ score, totalQuestions, restartQuiz }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-purple-100">

      <h1 className="text-3xl font-bold mb-4">
        Quiz Finished 🎉
      </h1>

      <h2 className="text-xl mb-6">
        Your Score: {score} / {totalQuestions}
      </h2>

      <button
        onClick={restartQuiz}
        className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
      >
        Restart Quiz
      </button>

    </div>
  );
}

export default Result;