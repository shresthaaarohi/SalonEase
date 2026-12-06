
let users = JSON.parse(localStorage.getItem("users")) || [];

// Show Signup Form
function signup() {
    document.getElementById("signupForm").style.display = "block";
    document.getElementById("loginForm").style.display = "none";

    document.getElementById("heading").innerHTML = "Create Account";
    document.getElementById("message").innerHTML = "";
}

// Show Login Form
function loginPage() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";

    document.getElementById("heading").innerHTML = "Welcome Back";
    document.getElementById("message").innerHTML = "";
}

// Register User
function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    if (name == "" || email == "" || password == "") {
        alert("Please fill all fields!");
        return;
    }

    let existingUser = users.find(u => u.email == email);

    if (existingUser) {
        alert("Email already registered!");
        return;
    }

    let newUser = {
        name: name,
        email: email,
        password: password,
        role: role
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";

    loginPage();
}

// Login User
function checkLogin() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = users.find(u =>
        u.email == email && u.password == password
    );

    if (user) {

        document.getElementById("mainPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        document.getElementById("userInfo").innerHTML =
            "Name: " + user.name + "<br>" +
            "Email: " + user.email + "<br>" +
            "Role: " + user.role;

    } else {
        document.getElementById("message").innerHTML =
            "Invalid Email or Password!";
    }
}

// Logout User
function logout() {

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("mainPage").style.display = "block";

    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";

    loginPage();

    alert("Logout Successful!");
}
