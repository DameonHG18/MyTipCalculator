function calculateTip() {
    let subtotal = parseFloat(document.getElementById("subtotalInput").value);
    let tipPercent = parseFloat(document.getElementById("tipPercentage").value);

    if (isNaN(subtotal) || isNaN(tipPercent)){
        alert("Please enter valid numbers.")
        return;
    }

    if (isNaN(subtotal) || subtotal <= 0){
        alert("Please enter a valid subtotal greater than 0.");
        return;
    }

    if (isNaN(tipPercent) || tipPercent <= 0) {
        alert("Please enter a valid tip percentage greater than 0");
        return;
    }

    let tipAmount = subtotal * (tipPercent/100);
    let total = subtotal + tipAmount;

    document.getElementById("mealCost").textContent = subtotal.toFixed(2);
    document.getElementById("tipPercent").textContent = tipPercent;
    document.getElementById("tipAmount").textContent = tipAmount.toFixed(2);
    document.getElementById("totalCost").textContent = total.toFixed(2);
}