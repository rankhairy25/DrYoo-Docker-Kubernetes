
function validateSignUp(event) {
    event.preventDefault(); 
    alert("Account Created Successfully! Now please Sign In. ");
    window.location.href = "signin.html"; 
}


function validateSignIn(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('pass').value;

    if (email === "admin@dryoo.com" && password === "123456") {
        alert("Login Successful! Welcome ");
        window.location.href = "index.html"; 
    } else {
        alert("Invalid credentials! Try: admin@dryoo.com / 123456 ");
    }
}


function orderNow() {
    alert("Adding to Bag... Redirecting to Order Form ");
    window.location.href = "checkout.html"; 
}


function changeImg(imgName) {
    document.getElementById('mainImage').src = imgName;
}
