import React, { useState } from 'react'
import Quiz from './components/Quiz'
import Home from './components/Home'

function App() {

  // ye state decide karega home show ho ya quiz
  const [startQuiz, setStartQuiz] = useState(false)

  return (
    <div className='App'>

      {startQuiz ? (

        // agar quiz start ho gaya
        <Quiz />

      ) : (

        // home screen
        <Home startQuiz={() => setStartQuiz(true)} />

      )}

    </div>
  )
}

export default App