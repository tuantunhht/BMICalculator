let BMI = null
function calculate() {
    let weight = +document.getElementById("weight").value;
    let height = +document.getElementById("height").value;
    BMI = weight / (height * height)
    if (BMI < 18.5) document.write('Underweight')
    else if (BMI < 25) document.write('Normal')
    else if (BMI < 30) document.write('Overweight')
    else document.write('Obese')
}