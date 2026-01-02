//Register Validation

var nameInput = document.getElementById('name');
var emailInput = document.getElementById('email');
var passwordInput = document.getElementById('password');
var registerBtn = document.getElementById('register-btn');
var errorPlaceholder = document.querySelectorAll('.error_paceholder p');
let hasError = false;

// Name Validation
nameInput.addEventListener('input', () => {
        const nameValue = nameInput.value.trim();
        console.log(nameValue);
        
        if (nameValue === '') {
            errorPlaceholder[0].textContent = 'Name is required.';
            hasError = true;
        } else {
            errorPlaceholder[0].textContent = '';
            hasError = false;
        }
});

emailInput.addEventListener('input', () => {
        const emailValue = emailInput.value.trim();
        console.log(emailValue);
        
        if (emailValue === '') {
            errorPlaceholder[1].textContent = 'Email is required.';
            hasError = true;
        } else {
            errorPlaceholder[1].textContent = '';
            hasError = false;
        }
});

const rules = {
length: {
    element: document.getElementById('length'),
    test: (value) => value.length >= 8
},
uppercase: {
    element: document.getElementById('uppercase'),
    test: (value) => /[A-Z]/.test(value)
},
number: {
    element: document.getElementById('number'),
    test: (value) => /\d/.test(value)
}
};


passwordInput.addEventListener('input', () => {
var value = passwordInput.value;

Object.values(rules).forEach(rule => {
    const icon = rule.element.querySelector('i');
    icon.innerText = '';
    if (rule.test(value)) {
    rule.element.classList.remove('invalid');
    rule.element.classList.add('valid');

    icon.classList.remove('fa-x');
    icon.classList.add('fa-check');
    } else {
    rule.element.classList.remove('valid');
    rule.element.classList.add('invalid');

    icon.classList.remove('fa-check');
    icon.classList.add('fa-x');
    }
});
});