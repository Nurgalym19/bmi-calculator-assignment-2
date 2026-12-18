function calculateBMI(weight, height) {
    const bmi = weight / (height * height);

    let category = "";
    let colorClass = "";

    if (bmi < 18.5) {
        category = "Underweight";
        colorClass = "underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
        colorClass = "normal";
    } else if (bmi < 30) {
        category = "Overweight";
        colorClass = "overweight";
    } else {
        category = "Obese";
        colorClass = "obese";
    }

    return {
        bmi: bmi.toFixed(2),
        category: category,
        colorClass: colorClass
    };
}

module.exports = { calculateBMI };