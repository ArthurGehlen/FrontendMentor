// Hooks
import { useState } from "react";

// Images
import icon_plus from "../assets/images/icon-plus.svg";
import icon_minus from "../assets/images/icon-minus.svg";

const FaqQuestion = ({ question_obj, currentQuestion, setCurrentQuestion }) => {
  const isOpen = currentQuestion === question_obj.id;

  const handle_click = () => {
    setCurrentQuestion(isOpen ? null : question_obj.id);
  };

  return (
    <div className="question">
      <header onClick={handle_click}>
        <p>{question_obj.question}</p>

        <img src={isOpen ? icon_minus : icon_plus} alt="Toggle question" />
      </header>

      {isOpen && (
        <p className="question_description">{question_obj.description}</p>
      )}
    </div>
  );
};

export default FaqQuestion;
