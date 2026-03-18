import React from 'react'
import { motion } from "framer-motion"

function Home({ startQuiz }) {

  return (

    // -------------  START QUIZ  --------------------

    <motion.div
      className='flex flex-col items-center justify-center h-screen bg-blue-200'

      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >

      <h1 className='text-4xl font-bold mb-6'>
        Welcome to Quiz App
      </h1>

      <button
        onClick={startQuiz}

        className='bg-blue-500 text-white px-6 py-3 rounded hover:bg-pink-400 transition'
      >
        Start Quiz
      </button>

    </motion.div>
  )
}

export default Home