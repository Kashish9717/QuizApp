/*
QuestionList.jsx

=>h2 : ques => ul li option.map : onClick taki option click hopaye and handelufcntion make ->  handelFunction paas krge quix me as a props
=>button: option select k baad New Ques enable hojaye -> new usestate Quiz me ->

=>curentAnswer pass krege list me
=>correct answer blue hoga
=>wrong answer red hoga
*/

import React from "react";
import { motion } from "framer-motion";

function QuestionList({
  question,
  options,
  handelClick,
  currentAnswer,
  correctAnswer,
  nextQuestion
}) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen bg-purple-100 p-6"

      // component jab load hoga tab ye animation chalegi
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >

      {/* Question Box */}
      <motion.h2
        className="text-2xl font-bold mb-6 text-gray-800 text-center"

        // question ke liye small animation
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {question}
      </motion.h2>

      {/* Options List */}
      <ul className="space-y-3 w-full max-w-md">

        {/* Map function options array par loop karega */}
        {options.map((option, index) => {

          let optionColor = "bg-white hover:bg-purple-200";

          // agar user ne option select kar liya
          if (currentAnswer !== null) {

            // correct answer blue
            if (option === correctAnswer) {
              optionColor = "bg-blue-500 text-white";
            }

            // wrong answer red
            if (option === currentAnswer && option !== correctAnswer) {
              optionColor = "bg-red-500 text-white";
            }
          }

          return (
            <motion.li
              key={index}

              // option tabhi click hoga jab abhi koi answer select na hua ho
              onClick={() => currentAnswer === null && handelClick(option)}

              className={`p-3 rounded-lg text-center cursor-pointer transition shadow-md ${optionColor}`}

              // hover animation
              whileHover={{ scale: 1.05 }}

              // click animation
              whileTap={{ scale: 0.95 }}
            >
              {option}
            </motion.li>
          );
        })}

      </ul>

      {/* Jab tak option select na ho tab tak next ques disable */}
      <motion.button
        disabled={currentAnswer === null}

        className={`mt-6 px-6 py-2 rounded-lg text-white shadow
      
        ${
          currentAnswer === null
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-purple-600 hover:bg-purple-700"
        }
        `}

        // next ques me other ques
        onClick={nextQuestion}

        whileHover={currentAnswer !== null ? { scale: 1.05 } : {}}
        whileTap={currentAnswer !== null ? { scale: 0.9 } : {}}
      >
        Next Question
      </motion.button>

    </motion.div>
  );
}

export default QuestionList;