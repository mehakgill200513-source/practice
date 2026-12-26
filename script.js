function showAlert(message) {
    alert(message);
}
async function shopNow() {
    alert("Welcome to our heels collection!");

    await new Promise(resolve => setTimeout(resolve, 2000));

    alert("Thank you for visiting HeelAura!");
}