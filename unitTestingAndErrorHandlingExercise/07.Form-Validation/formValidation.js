function validate() {
    let formRef = document.getElementById('registerForm');
    let userNameRef = document.getElementById('username');
    let emailRef = document.getElementById('email');
    let passwordRef = document.getElementById('password');
    let cofPasswordRef = document.getElementById('confirm-password');
    let companyRef = document.getElementById('company');
    let companyInfoRef = document.getElementById('companyInfo');
    let companyNumberRef = document.getElementById('companyNumber');
    let validDiv = document.getElementById('valid');

    let userNamePattern = /^[a-zA-Z0-9]{3,20}$/;
    let emailPattern = /^[^@.]+@[^@]*\.[^@]*$/;
    let passwordPattern = /^\w{5,15}$/;

    companyRef.addEventListener('change', () => {
        if (companyRef.checked) {
            companyInfoRef.style.display = 'block';
        } else {
            companyInfoRef.style.display = 'none';
        }
    });

    formRef.addEventListener('submit', onsubmit);

    function onsubmit(ev) {
        ev.preventDefault();
        let isFormValid = true;

        if (userNamePattern.test(userNameRef.value)) {
            correctField(userNameRef);
        } else {
            incorrectField(userNameRef);
        }

        if (emailPattern.test(emailRef.value)) {
            correctField(emailRef);
        } else {
            incorrectField(emailRef);
        }


        if (passwordPattern.test(passwordRef.value) && 
            passwordPattern.test(cofPasswordRef.value) && 
            passwordRef.value === cofPasswordRef.value) {
            correctField(passwordRef);
            correctField(cofPasswordRef);
        } else {
            incorrectField(passwordRef);
            incorrectField(cofPasswordRef);
        }

        if (companyRef.checked) {
            let num = Number(companyNumberRef.value);
            if (companyNumberRef.value.trim() !== '' && num >= 1000 && num <= 9999) {
                correctField(companyNumberRef);
            } else {
                incorrectField(companyNumberRef);
            }
        }

        if (isFormValid) {
            validDiv.style.display = 'block';
        } else {
            validDiv.style.display = 'none';
        }

        function incorrectField(field) {
            field.style.borderColor = 'red';
            isFormValid = false;
        }

        function correctField(field) {
            field.style.border = 'none';
        }
    }
}
