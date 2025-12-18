const form = document.querySelector('form');
// this usecase will give you empty
// const height = parseInt(document.querySelector('#height').value)

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if (height === '' || height < 0 || isNaN(height)) {
    results.innerHTML = `Please give a valid height ${height}`;
  } else if (weight === '' || weight < 0 || isNaN(weight)) {
    results.innerHTML = `Please give a valid weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    //show the result
    results.innerHTML = `<span>${bmi}</span>`;
  }
});

//1. Project Introduction

//The BMI Calculator is a web-based application developed using HTML, CSS, and JavaScript.
//Its purpose is to calculate the Body Mass Index (BMI) of a user based on their height and weight, and display the result instantly on the screen.

//This project focuses on core JavaScript concepts such as DOM manipulation, event handling, form validation, and basic mathematical logic.

//2. Real-World Problem It Solves

//BMI is a commonly used health metric that gives a general idea about a person’s body weight status.
//Using this calculator, users can quickly understand whether they are underweight, normal, or overweight without any manual calculation.

//This makes the project practical and relevant to health, fitness, and medical-related applications.

