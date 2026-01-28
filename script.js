function checkPrime() {
  let number = Number(document.getElementById("numberInput").value);
  let result = document.getElementById("result");

  if (number <= 1 || isNaN(number)) {
    result.textContent = "Please enter a valid number greater than 1.";
    return;
  }

  let isPrime = true;

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }

  result.textContent = isPrime
    ? number + " is a prime number"
    : number + " is not a prime number";
}
