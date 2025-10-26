
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const toggleToSignup = document.getElementById('toggle-to-signup');
const toggleToLogin = document.getElementById('toggle-to-login');
const formTitle = document.getElementById('form-title');

toggleToSignup.addEventListener('click', () => {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    formTitle.innerText = "Sign Up";
});

toggleToLogin.addEventListener('click', () => {
    signupForm.style.display = 'none';
    loginForm.style.display = 'block';
    formTitle.innerText = "Login";
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value.trim();

    if(name && email && password){
        const user = { name, email, password };
        localStorage.setItem('user', JSON.stringify(user));
        alert(`Signed up successfully! You can now login.`);
        signupForm.reset();
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
        formTitle.innerText = "Login";
    }
});


loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();

    const storedUser = JSON.parse(localStorage.getItem('user'));

    if(storedUser && storedUser.email === email && storedUser.password === password){
        localStorage.setItem('loggedInUser', JSON.stringify(storedUser));
        alert(`Welcome, ${storedUser.name}!`);
        window.location.href = 'dashboard.html';
    } else {
        alert("Invalid email or password");
    }
});
