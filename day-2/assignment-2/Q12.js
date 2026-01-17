// 12 Timers
// Concepts: setInterval

// Assignments
// Create a countdown timer using setInterval.

function countdownTimer(seconds) {
  let remainingTime = seconds;

  const intervalId = setInterval(() => {
    console.log(remainingTime);
    remainingTime--;

    if (remainingTime < 0) {
      clearInterval(intervalId);
      console.log("Countdown finished!");
    }
  }, 1000);
}

countdownTimer(5);