
function calculateBMI() {
  // input se values lena
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;

  // string → number convert karna
  weight = parseFloat(weight);
  height = parseFloat(height);

  // agar koi input empty h ya 0 h
  if (!weight || !height) {
    document.getElementById("result").innerText = "⚠️ Please enter valid weight and height!";
    return; // yaha se function ruk jayega
  }

  // BMI calculate karna
  let bmi = weight / (height * height);

  // BMI ko 2 decimal tak fix karna
  bmi = bmi.toFixed(2);

  // BMI result aur if-else conditions
  let message = "";
  if (bmi < 18.5) {
    message = "Underweight ";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    message = "Normal ";
  } else if (bmi >= 25 && bmi < 29.9) {
    message = "Overweight ";
  } else {
    message = "Obese ";
  }

  // result show karna
  document.getElementById("result").innerText = "Your BMI is: " + bmi + " → " + message;

  // console me check karne ke liye
  console.log("Weight:", weight, "Height:", height, "BMI:", bmi );
}




