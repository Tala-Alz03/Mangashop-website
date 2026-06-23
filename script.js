// connecting to the payment form


const button = document.getElementById("continueBtn");      // gets the button and message area from the payment page
const message = document.getElementById("message");


// card requiremnts to be entered in the payment section

if (button){

button.addEventListener("click", function()
{ 
    
    
    const cardNumber = document.getElementById("cardNumber").value;
    const masterCardPattern = /^(51|52|53|54|55)[0-9]{14}$/;
    const expMonth = document.getElementById("expMonth").value;
    const expYear = document.getElementById("expYear").value;
    const cvv = document.getElementById("cvv").value;

    const currentDate = new Date()
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    // using Mastercard for payments

if (!masterCardPattern.test(cardNumber)){
    message.textContent = "Card Number must be 16 digits and start with 51,52,53,54,55.";
    return;
}

if (expMonth < 1 || expMonth > 12 ) {
message.textContent = "Expiry month must be between 1 and 12.";
return;
}

if (expYear < currentYear) {
    message.textContent = "Card Has Expired";                        
    return;
}                                                                          

if (expYear == currentYear && expMonth < currentMonth){
    message.textContent = "Card Has expired";
    return;
}


if ((cvv.length !== 3 && cvv.length !== 4) || isNaN(cvv)) {
    message.textContent = "CVV must be 3 or 4 digits long";
    return;
}

// sends a post request to the server using json and catches any errors

fetch("https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard", { 
    method: "POST",

    headers: { 
        "Content-Type": "application/json"

    },
    body: JSON.stringify({ 
        master_card: Number(cardNumber),
        exp_year: Number(expYear),
        exp_month: Number(expMonth),
        cvv_code: cvv
    })
})

.then(function(response){
    return response.json();
})

.then(function(data){ 
    
    const lastFourDigits = cardNumber.slice(-4);

    sessionStorage.setItem("cardLastFour", lastFourDigits);
    window.location.href = "success.html";


})

.catch(function(error){ 
    message.textContent = "Payment failed :(";

});







});

}

// card display for the success page by showing the last 4 digits only

const cardDisplay = document.getElementById("cardDisplay");

if(cardDisplay) {
    const lastFourDigits = sessionStorage.getItem("cardLastFour");

    cardDisplay.textContent =
    "**** **** **** " + lastFourDigits;
}





