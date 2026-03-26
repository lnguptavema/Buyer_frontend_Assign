import React, { useState, useEffect } from "react";
import "./App.css";

export const questions = [
  {
    question: "Which method is used to create a React component?",
    options: ["React.createComponent()", "React.createClass()", "React.makeComponent()", "React.buildComponent()"],
    answer: "React.createClass()"
  },
  {
    question: "What is JSX in React?",
    options: ["A JavaScript function", "A syntax extension for JavaScript", "A CSS framework", "A React hook"],
    answer: "A syntax extension for JavaScript"
  },
  {
    question: "Which hook is used to manage state in a functional component?",
    options: ["useState()", "useEffect()", "useContext()", "useReducer()"],
    answer: "useState()"
  },
  {
    question: "Which hook is used to perform side effects in functional components?",
    options: ["useState()", "useEffect()", "useMemo()", "useCallback()"],
    answer: "useEffect()"
  },
  {
    question: "How do you pass data from a parent to a child component?",
    options: ["State", "Props", "Context", "Hooks"],
    answer: "Props"
  },
  {
    question: "What is the virtual DOM in React?",
    options: [
      "A copy of the real DOM kept in memory",
      "A new browser DOM",
      "A CSS layout engine",
      "A database for components"
    ],
    answer: "A copy of the real DOM kept in memory"
  },
  {
    question: "Which method is used to update state in a class component?",
    options: ["this.setState()", "this.updateState()", "this.stateChange()", "this.modifyState()"],
    answer: "this.setState()"
  },
  {
    question: "What does 'lifting state up' mean in React?",
    options: [
      "Moving state to a higher-level component",
      "Creating global variables",
      "Using useEffect hook",
      "Using Redux"
    ],
    answer: "Moving state to a higher-level component"
  },
  {
    question: "Which of the following is used for routing in React?",
    options: ["React Router", "React Navigation", "React Route", "React Link"],
    answer: "React Router"
  },
  {
    question: "What is the purpose of keys in React lists?",
    options: [
      "To identify elements uniquely for efficient DOM updates",
      "To encrypt data",
      "To link components",
      "To style elements"
    ],
    answer: "To identify elements uniquely for efficient DOM updates"
  },
  {
    question: "Which hook is used to memoize expensive calculations?",
    options: ["useMemo()", "useCallback()", "useEffect()", "useRef()"],
    answer: "useMemo()"
  },
  {
    question: "Which hook is used to persist values across renders without causing re-renders?",
    options: ["useMemo()", "useCallback()", "useRef()", "useState()"],
    answer: "useRef()"
  },
  {
    question: "What is the default behavior of React.StrictMode?",
    options: [
      "Highlights potential problems in an app",
      "Optimizes performance automatically",
      "Blocks all console warnings",
      "Prevents component re-rendering"
    ],
    answer: "Highlights potential problems in an app"
  },
  {
    question: "What does React.Fragment do?",
    options: [
      "Groups multiple elements without adding extra nodes to DOM",
      "Creates a div wrapper",
      "Creates a new component",
      "Triggers re-renders"
    ],
    answer: "Groups multiple elements without adding extra nodes to DOM"
  },
  {
    question: "Which lifecycle method is called once after the component mounts in class components?",
    options: ["componentDidMount()", "componentWillMount()", "componentDidUpdate()", "shouldComponentUpdate()"],
    answer: "componentDidMount()"
  },
  {
    question: "Which of the following is true about controlled components?",
    options: [
      "Form data is handled by React state",
      "Form data is handled by the DOM only",
      "Form data is uncontrolled",
      "Form data cannot be submitted"
    ],
    answer: "Form data is handled by React state"
  },
  {
    question: "What is the difference between React and ReactDOM?",
    options: [
      "React is the library for UI components, ReactDOM handles DOM rendering",
      "ReactDOM is the library for UI, React handles DOM rendering",
      "React and ReactDOM are the same",
      "ReactDOM is deprecated"
    ],
    answer: "React is the library for UI components, ReactDOM handles DOM rendering"
  },
  {
    question: "Which of these is NOT a feature of React?",
    options: [
      "Virtual DOM",
      "One-way data binding",
      "JSX",
      "Two-way data binding by default"
    ],
    answer: "Two-way data binding by default"
  },
  {
    question: "How can you optimize performance in React applications?",
    options: [
      "Using React.memo, useMemo, useCallback",
      "Adding more state in every component",
      "Avoiding functional components",
      "Using inline CSS only"
    ],
    answer: "Using React.memo, useMemo, useCallback"
  },
  {
    question: "What does the useReducer hook do?",
    options: [
      "Manages complex state logic in functional components",
      "Fetches data from an API",
      "Handles side effects",
      "Replaces useEffect"
    ],
    answer: "Manages complex state logic in functional components"
  }
];
function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [attemptedQuestions, setAttemptedQuestions] = useState(0);
  const [attemptedCorrect, setAttemptedCorrect] = useState(0);
  const [attemptedWrong, setAttemptedWrong] = useState(0);
  const [quizHistory, setQuizHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load quiz history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('quizHistory');
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);
        setQuizHistory(Array.isArray(parsedHistory) ? parsedHistory : []);
      } catch (error) {
        console.error('Error loading quiz history:', error);
        setQuizHistory([]);
      }
    }
  }, []);

  // Save quiz result to history
  const saveQuizResult = (finalScore, totalQuestions, attempted, correct, wrong) => {
    const formatDate = (date) => {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                     'July', 'August', 'September', 'October', 'November', 'December'];
      
      const dayName = days[date.getDay()];
      const day = date.getDate();
      const monthName = months[date.getMonth()];
      const year = date.getFullYear();
      
      let hours = date.getHours();
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // Convert 0 to 12
      
      return `${dayName} ${day} ${monthName} ${year} ${hours}:${minutes} ${ampm}`;
    };

    const newResult = {
      id: Date.now(),
      date: formatDate(new Date()),
      score: finalScore,
      total: totalQuestions,
      attempted: attempted,
      correct: correct,
      wrong: wrong,
      percentage: Math.round((finalScore / totalQuestions) * 100)
    };

    const updatedHistory = [newResult, ...quizHistory].slice(0, 10); // Keep only last 10
    setQuizHistory(updatedHistory);
    localStorage.setItem('quizHistory', JSON.stringify(updatedHistory));
  };

  // Save quiz result when quiz finishes
  useEffect(() => {
    if (quizFinished) {
      saveQuizResult(score, questions.length, attemptedQuestions, attemptedCorrect, attemptedWrong);
    }
  }, [quizFinished]);

  const handleSubmit = () => {
    if (!selectedOption) return alert("Please select an option!");

    setShowAnswer(true);
    setAttemptedQuestions(attemptedQuestions + 1);
    
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
      setAttemptedCorrect(attemptedCorrect + 1);
    } else {
      setAttemptedWrong(attemptedWrong + 1);
    }

    // If this is the last question, finish the quiz immediately
    if (currentQuestion === questions.length - 1) {
      setQuizFinished(true);
    }
  };

  const handleNext = () => {
    setSelectedOption("");
    setShowAnswer(false);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleEndQuiz = () => {
    setQuizFinished(true);
  };

  const startNewQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption("");
    setShowAnswer(false);
    setScore(0);
    setQuizFinished(false);
    setAttemptedQuestions(0);
    setAttemptedCorrect(0);
    setAttemptedWrong(0);
    setShowHistory(false);
  };

  const toggleHistory = () => {
    setShowHistory(!showHistory);
  };

  if (showHistory) {
    return (
      <div className="container">
        <h1>Quiz History</h1>
        <p className="history-subtitle">Your last 10 quiz attempts</p>
        
        {quizHistory.length === 0 ? (
          <div className="no-history">
            <p>No quiz history yet. Take your first quiz!</p>
          </div>
        ) : (
          <div className="history-list">
            {quizHistory.map((result, index) => (
              <div key={result.id} className="history-item">
                <div className="history-header">
                  <span className="history-number">#{index + 1}</span>
                  <span className="history-date">{result.date}</span>
                </div>
                <div className="history-stats">
                  <div className="history-stat">
                    <span className="stat-label">Score:</span>
                    <span className="stat-value">{result.score}/{result.total}</span>
                  </div>
                  <div className="history-stat">
                    <span className="stat-label">Percentage:</span>
                    <span className="stat-value">{result.percentage}%</span>
                  </div>
                  <div className="history-stat">
                    <span className="stat-label">Attempted:</span>
                    <span className="stat-value">{result.attempted}</span>
                  </div>
                  <div className="history-stat">
                    <span className="stat-label">Correct:</span>
                    <span className="stat-value correct">{result.correct}</span>
                  </div>
                  <div className="history-stat">
                    <span className="stat-label">Wrong:</span>
                    <span className="stat-value wrong">{result.wrong}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="button-group">
          <button onClick={startNewQuiz} className="btn">Start New Quiz</button>
          <button onClick={toggleHistory} className="btn btn-secondary">
            {quizFinished ? 'Back to Results' : 'Back to Quiz'}
          </button>
        </div>
      </div>
    );
  }

  if (quizFinished) {
    const unattemptedQuestions = questions.length - attemptedQuestions;
    
    return (
      <div className="container">
        <h1>Quiz Completed!</h1>
        
        <div className="results-card">
          <div className="result-item">
            <h3>Total Questions</h3>
            <p className="result-number">{questions.length}</p>
          </div>
          
          <div className="result-item">
            <h3>Questions Attempted</h3>
            <p className="result-number">{attemptedQuestions}</p>
          </div>
          
          <div className="result-item correct">
            <h3>Correct Answers</h3>
            <p className="result-number">{attemptedCorrect}</p>
            {attemptedQuestions > 0 ? (
              <p className="result-percentage">
                ({Math.round((attemptedCorrect / attemptedQuestions) * 100)}%)
              </p>
            ) : (
              <p className="result-percentage">(0%)</p>
            )}
          </div>
          
          <div className="result-item wrong">
            <h3>Wrong Answers</h3>
            <p className="result-number">{attemptedWrong}</p>
            {attemptedQuestions > 0 ? (
              <p className="result-percentage">
                ({Math.round((attemptedWrong / attemptedQuestions) * 100)}%)
              </p>
            ) : (
              <p className="result-percentage">(0%)</p>
            )}
          </div>
          
          <div className="result-item unattempted">
            <h3>Unattempted Questions</h3>
            <p className="result-number">{unattemptedQuestions}</p>
            <p className="result-percentage">
              ({Math.round((unattemptedQuestions / questions.length) * 100)}%)
            </p>
          </div>
          
          <div className="result-item total-score">
            <h3>Final Score</h3>
            <p className="result-number">{score} / {questions.length}</p>
            <p className="result-percentage">
              ({Math.round((score / questions.length) * 100)}%)
            </p>
          </div>
        </div>
        
        <div className="button-group">
          <button onClick={startNewQuiz} className="btn">Take Quiz Again</button>
          <button onClick={toggleHistory} className="btn btn-secondary">View History</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="quiz-header">
        <h1>Simple MCQ Quiz</h1>
        <button onClick={toggleHistory} className="btn btn-small history-btn">
          📊 History
        </button>
      </div>
      <div className="question-card">
        <h2>Question {currentQuestion + 1} of {questions.length}</h2>
        <p>{questions[currentQuestion].question}</p>

        <div className="options">
          {questions[currentQuestion].options.map((option) => {
            let optionClass = "option";
            if (showAnswer) {
              if (option === questions[currentQuestion].answer) {
                optionClass += " correct-answer";
              }
              if (option === selectedOption) {
                if (option === questions[currentQuestion].answer) {
                  optionClass += " correct";
                } else {
                  optionClass += " wrong";
                }
              }
            }
            return (
              <label key={option} className={optionClass}>
                <input
                  type="radio"
                  name="option"
                  value={option}
                  checked={selectedOption === option}
                  onChange={() => setSelectedOption(option)}
                  disabled={showAnswer}
                />
                {option}
              </label>
            );
          })}
        </div>

        {!showAnswer && (
          <div className="button-group">
            <button onClick={handleSubmit} className="btn">Submit</button>
            <button onClick={handleEndQuiz} className="btn btn-secondary">End Quiz</button>
          </div>
        )}

        {showAnswer && (
          <>
            <div className="button-group">
              <button onClick={handleNext} className="btn">
                {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
              </button>
              <button onClick={handleEndQuiz} className="btn btn-secondary">End Quiz</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;