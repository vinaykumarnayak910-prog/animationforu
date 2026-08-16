import { useState } from "react";
import "./App.css";

function App() {
  const [scene, setScene] = useState(1);

  const [noAttempts, setNoAttempts] = useState(0);

  const [noPosition, setNoPosition] = useState({
    x: 0,
    y: 0,
  });

  const [answers, setAnswers] = useState({
    eyes: "",
    outfit: "",
    free: "",
    time: "",
  });

  // ==========================================
  // NO BUTTON - PAGE 1
  // ==========================================

  const handleNo = () => {
    const nextAttempt = noAttempts + 1;

    // After 10 attempts, finally allow the "NO"
    if (nextAttempt >= 10) {
      setScene(99);
      return;
    }

    setNoAttempts(nextAttempt);

    // Move the button to a random location
    const x = Math.random() * 260 - 130;
    const y = Math.random() * 200 - 100;

    setNoPosition({
      x,
      y,
    });
  };

  // ==========================================
  // EYES QUESTION
  // ==========================================

  const handleEyesAnswer = (answer) => {
    setAnswers((previous) => ({
      ...previous,
      eyes: answer,
    }));

    setScene(4);
  };

  // ==========================================
  // OUTFIT
  // ==========================================

  const continueFromOutfit = () => {
    setScene(5);
  };

  // ==========================================
  // FREE QUESTION
  // ==========================================

  const handleFreeAnswer = (answer) => {
    setAnswers((previous) => ({
      ...previous,
      free: answer,
    }));

    setScene(6);
  };

  // ==========================================
  // TIME SELECTION
  // ==========================================

  const selectTime = (time) => {
    setAnswers((previous) => ({
      ...previous,
      time: time,
    }));

    setScene(7);
  };

  // ==========================================
  // PAGE 99
  // SHE FINALLY CLICKED NO
  // ==========================================

  if (scene === 99) {
    return (
      <div className="scene no-final-scene">

        <div className="floating-flower flower-one">
          🌸
        </div>

        <div className="floating-flower flower-two">
          🥀
        </div>

        <div className="card">

          <div className="emoji">
            😭
          </div>

          <h1>
            Okay okay...
          </h1>

          <p className="subtext">
            Fine 😭
            <br />
            <br />
            We'll meet some other time.
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE 1
  // MAIN QUESTION
  // ==========================================

  if (scene === 1) {
    return (
      <div className="scene">

        <div className="floating-flower flower-one">
          🌸
        </div>

        <div className="floating-flower flower-two">
          🌻
        </div>

        <div className="floating-flower flower-three">
          🌷
        </div>

        <div className="card">

          <div className="emoji">
            👀
          </div>

          <p className="small-text">
            Before tomorrow...
          </p>

          <h1>
            Sure you wanna meet me tomorrow?
          </h1>

          <p className="subtext">
            Think carefully before answering 😌
          </p>

          <div className="buttons">

            <button
              className="yes-button"
              onClick={() => setScene(2)}
            >
              YES ❤️
            </button>

            <button
              className="no-button"
              onClick={handleNo}
              style={{
                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
              }}
            >
              NO 😏
            </button>

          </div>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE 2
  // YES CELEBRATION ❤️
  // ==========================================

  if (scene === 2) {
    return (
      <div className="scene celebration-scene">

        <div className="celebration-particle particle-1">
          ❤️
        </div>

        <div className="celebration-particle particle-2">
          🌸
        </div>

        <div className="celebration-particle particle-3">
          ✨
        </div>

        <div className="celebration-particle particle-4">
          💕
        </div>

        <div className="celebration-particle particle-5">
          🌻
        </div>

        <div className="celebration-particle particle-6">
          🦋
        </div>

        <div className="card celebration-card">

          <div className="celebration-emoji">
            😭❤️
          </div>

          <p className="small-text">
            WAIT...
          </p>

          <h1>
            YOU SAID YES?!
          </h1>

          <p className="celebration-text">
            I'm genuinely happy you said yes. 🥹
          </p>

          <p className="subtext">
            Okay...
            <br />
            now I have a few very important questions 👀
          </p>

          <button
            className="yes-button continue-button"
            onClick={() => setScene(3)}
          >
            Okay, ask me 😌
          </button>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE 3
  // EYES QUESTION 👀
  // ==========================================

  if (scene === 3) {
    return (
      <div className="scene eyes-scene">

        <div className="floating-flower flower-one">
          🦋
        </div>

        <div className="floating-flower flower-two">
          ✨
        </div>

        <div className="card">

          <div className="emoji">
            👀
          </div>

          <p className="small-text">
            First question...
          </p>

          <h1>
            Can I look into your eyes
            for a little longer tomorrow?
          </h1>

          <p className="subtext">
            Be honest 👀
          </p>

          <div className="buttons">

            <button
              className="yes-button"
              onClick={() => handleEyesAnswer("yes")}
            >
              YES 🙈
            </button>

            <button
              className="no-button"
              onClick={() => handleEyesAnswer("maybe")}
            >
              MAYBE 👀
            </button>

          </div>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE 4
  // OUTFIT QUESTION 👗
  // ==========================================

  if (scene === 4) {
    return (
      <div className="scene outfit-scene">

        <div className="floating-flower flower-one">
          🌸
        </div>

        <div className="floating-flower flower-two">
          👗
        </div>

        <div className="card">

          <div className="emoji">
            👗
          </div>

          <p className="small-text">
            Important question...
          </p>

          <h1>
            What are you wearing tomorrow? 👀
          </h1>

          <input
            className="answer-input"
            type="text"
            placeholder="Tell me..."
            value={answers.outfit}
            onChange={(event) =>
              setAnswers((previous) => ({
                ...previous,
                outfit: event.target.value,
              }))
            }
          />

          <button
            className="yes-button continue-button"
            onClick={continueFromOutfit}
          >
            Continue 🌸
          </button>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE 5
  // ARE YOU REALLY FREE?
  // ==========================================

  if (scene === 5) {
    return (
      <div className="scene free-scene">

        <div className="floating-flower flower-one">
          🐻
        </div>

        <div className="floating-flower flower-two">
          🌻
        </div>

        <div className="card">

          <div className="emoji">
            🤨
          </div>

          <p className="small-text">
            Be honest...
          </p>

          <h1>
            Are you REALLY free tomorrow?
          </h1>

          <p className="subtext">
            I'm asking seriously this time 😭
          </p>

          <div className="buttons">

            <button
              className="yes-button"
              onClick={() => handleFreeAnswer("yes")}
            >
              YES 😌
            </button>

            <button
              className="no-button"
              onClick={() => handleFreeAnswer("why")}
            >
              WHY?? 😭
            </button>

          </div>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE 6
  // TIME SELECTION ⏰
  // ==========================================

  if (scene === 6) {
    return (
      <div className="scene time-scene">

        <div className="floating-flower flower-one">
          🌻
        </div>

        <div className="floating-flower flower-two">
          🦋
        </div>

        <div className="floating-flower flower-three">
          ✨
        </div>

        <div className="card">

          <div className="emoji">
            ⏰
          </div>

          <p className="small-text">
            Okay... one last thing.
          </p>

          <h1>
            What time works best for you tomorrow?
          </h1>

          <p className="subtext">
            Pick one 👀
          </p>

          <div className="time-options">

            <button
              className="time-button"
              onClick={() => selectTime("11:45 AM")}
            >
              <span>11:45 AM</span>
              <small>Morning 🌤️</small>
            </button>

            <button
              className="time-button"
              onClick={() => selectTime("2:20 PM")}
            >
              <span>2:20 PM</span>
              <small>Afternoon ☀️</small>
            </button>

            <button
              className="time-button"
              onClick={() => selectTime("4:15 PM")}
            >
              <span>4:15 PM</span>
              <small>Evening 🌅</small>
            </button>

          </div>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE 7
  // FINAL 🌻
  // ==========================================

  if (scene === 7) {
    return (
      <div className="scene final-scene">

        <div className="celebration-particle particle-1">
          🌻
        </div>

        <div className="celebration-particle particle-2">
          🦋
        </div>

        <div className="celebration-particle particle-3">
          ✨
        </div>

        <div className="celebration-particle particle-4">
          🌸
        </div>

        <div className="card final-card">

          <div className="celebration-emoji">
            🌻
          </div>

          <p className="small-text">
            Perfect...
          </p>

          <h1>
            {answers.time}
          </h1>

          <p className="celebration-text">
            It's a plan then 😌
          </p>

          <p className="subtext">
            See you tomorrow.
            <br />
            <br />
            And don't be late 👀
          </p>

          <div className="final-heart">
            ❤️
          </div>

        </div>

      </div>
    );
  }

  return null;
}

export default App;