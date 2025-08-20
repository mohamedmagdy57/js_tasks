 let timeLeft = 3; 
    let timerId;
    const countdownEl = document.getElementById("countdown");
    const messageEl = document.getElementById("message");
    const resetBtn = document.getElementById("resetBtn");

    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    function updateCountdown() {
      countdownEl.textContent = formatTime(timeLeft);

      if (timeLeft <= 0) {
        clearInterval(timerId);
        messageEl.innerHTML = `Flash Sale Countdown! <a href="https://www.amazon.com" target="_blank">Click here</a>`;
        
        setTimeout(() => {
          window.location.href = "https://www.amazon.com";
        }, 5000);
      }

      timeLeft--;
    }

    function startTimer() {
      clearInterval(timerId);
    //   updateCountdown();
      timerId = setInterval(updateCountdown, 1000);
    }

    resetBtn.addEventListener("click", () => {
      timeLeft = 120;
      messageEl.textContent = "";
      startTimer();
    });

    startTimer();