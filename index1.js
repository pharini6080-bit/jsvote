function checkVotingEligibility() {
  while (true) {
    let name = prompt("Enter your name:");
    let age = prompt("Enter your age:");
    age = Number(age);
    if (isNaN(age)) {
      alert("Please enter a valid number for age.");
      continue;
    }

    if (age >= 18) {
      alert(`Hello ${name}, you are eligible to vote.`);
    } else {
      alert(`Sorry ${name}, you are not eligible to vote.`);
    }

    let repeat = confirm("Do you want to check again?");
    if (!repeat) {
      alert("Goodbye!");
      break;
    }
  }
}
checkVotingEligibility();
