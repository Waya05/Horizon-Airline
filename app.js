// PROFILE MENU
function toggleProfileMenu() {

    document.getElementById("profileSidebar")
    .classList.toggle("open");
}

// TOAST
function showToast(message, type = "success") {

    const toast =
    document.getElementById("toastNotification");

    const toastMessage =
    document.getElementById("toastMessage");

    toastMessage.innerText = message;

    toast.className =
    "toast-notification show " + type;

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// REGISTER
function registerUser(name, email, password, image) {

    const user = {
        name,
        email,
        password,
        image
    };

    localStorage.setItem(
        "horizonUser",
        JSON.stringify(user)
    );

    localStorage.setItem(
        "isLoggedIn",
        "true"
    );

    showToast(
        "🎉 Welcome to Horizon Airline, " + name + "!",
        "success"
    );

    loadProfile();

    setTimeout(() => {
        window.location.href = "Home.html";
    }, 2000);
}

// LOGIN
function loginUser(email, password) {

    const user =
    JSON.parse(localStorage.getItem("horizonUser"));

    if(user &&
       user.email === email &&
       user.password === password){

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        showToast(
            "✈ Welcome back, " + user.name + "!",
            "login"
        );

        loadProfile();

        setTimeout(() => {
            window.location.href = "Home.html";
        }, 1500);

    } else {

        showToast(
            "❌ Wrong Email or Password",
            "error"
        );
    }
}

// LOAD PROFILE
function loadProfile() {

    const user =
    JSON.parse(localStorage.getItem("horizonUser"));

    const loggedIn =
    localStorage.getItem("isLoggedIn");

    if(user && loggedIn === "true") {

        document.getElementById("profileName")
        .innerText = user.name;

        document.getElementById("sidebarProfileName")
        .innerText = user.name;

        document.getElementById("profileImage")
        .src = user.image;

        document.getElementById("sidebarProfileImage")
        .src = user.image;
    }
}

// LOGOUT
function logout() {

    localStorage.removeItem("isLoggedIn");

    location.reload();
}

// BOOKING
function bookFlight(){

    const loggedIn =
    localStorage.getItem("isLoggedIn");

    if(loggedIn !== "true"){

        showToast(
            "⚠ Please login first!",
            "error"
        );

        return;
    }

    document.getElementById("bookingPopup")
    .style.display = "flex";
}

function closePopup(){

    document.getElementById("bookingPopup")
    .style.display = "none";
}

// LOAD
window.onload = function(){

    loadProfile();
}

// LOAD PROFILE
function loadProfile() {
    const user = JSON.parse(localStorage.getItem("horizonUser"));
    const loggedIn = localStorage.getItem("isLoggedIn");

    const avatarWrapper = document.querySelector(".profile-avatar-wrapper");
    const authBox = document.querySelector(".auth-box");

    if (user && loggedIn === "true") {
        // Show avatar, hide login/signup buttons
        if (avatarWrapper) {
            avatarWrapper.style.display = "block";
            document.getElementById("headerProfileImg").src = user.image || "https://cdn-icons-png.flaticon.com/512/847/847969.png";
            document.getElementById("headerProfileName").innerText = user.name;
            document.getElementById("dropdownProfileImg").src = user.image || "https://cdn-icons-png.flaticon.com/512/847/847969.png";
            document.getElementById("dropdownProfileName").innerText = user.name;
            document.getElementById("dropdownProfileEmail").innerText = user.email;
        }
        if (authBox) authBox.style.display = "none";
    } else {
        if (avatarWrapper) avatarWrapper.style.display = "none";
        if (authBox) authBox.style.display = "flex";
    }
}

// TOGGLE PROFILE DROPDOWN
function toggleProfileDropdown() {
    document.getElementById("profileDropdown").classList.toggle("open");
}

// Close dropdown when clicking outside
document.addEventListener("click", function(e) {
    const wrapper = document.querySelector(".profile-avatar-wrapper");
    if (wrapper && !wrapper.contains(e.target)) {
        const dd = document.getElementById("profileDropdown");
        if (dd) dd.classList.remove("open");
    }
});

// LOGOUT
function logout() {
    localStorage.removeItem("isLoggedIn");
    location.reload();
}