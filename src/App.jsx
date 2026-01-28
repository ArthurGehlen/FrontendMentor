// Hooks
import { useState } from "react";

// Utils
import "./App.css";
import questions from "./utils/questions";

// Images
import icon_star from "./assets/images/icon-star.svg";

// Components
import FaqQuestion from "./components/FaqQuestion";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(null);

  return (
    <main>
      <h1>
        <img src={icon_star} alt="Star" />
        FAQs
      </h1>

      <div className="questions_wrapper">
        {questions.map((question) => (
          <FaqQuestion
            key={question.id}
            question_obj={question}
            currentQuestion={currentQuestion}
            setCurrentQuestion={setCurrentQuestion}
          />
        ))}
      </div>
    </main>
  );
}

export default App;
