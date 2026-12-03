function validate() {
    let formRef = document.getElementById('registerForm');
    formRef.addEventListener('submit', onsubmit);
    let userNameRef = document.getElementById('username');
    let userNameParttern = /^[a-zA-Z0-9]{3,20}$/;
    let emailRef = document.getElementById('email');
    let emailPattern = /^[^@]+@[^@]+\.[^@]+$/;
    let passwordRef = document.getElementById('password');
    let passwordPatern = /^[a-zA-Z0-9_]{5,15}$/
    let cofPasswordRef = document.getElementById('confirm-password');
    let companyRef = document.getElementById('company');
    let validDiv = document.getElementById('valid');

    function onsubmit(ev){
        ev.preventDefault();

        if(userNameParttern.test(userNameRef.value)){
            corectField(userNameRef);
        }else{
            incorectField(userNameRef)
        }

        if(!passwordPatern.test(passwordRef.value) || passwordRef.value !== cofPasswordRef.value){
            incorectField(passwordRef);
            incorectField(cofPasswordRef);
        }else{
            corectField(passwordRef);
            corectField(cofPasswordRef);
        }

        if(!emailPattern.test(emailRef.value)){
            incorectField(emailRef);

        }else{
            corectField(emailRef);
        }

        function incorectField(field){
            field.style.borderColor = 'red';
            validDiv.style.display = 'none'
        };

        function corectField(field){
            field.style.border = 'none';
            validDiv.style.display = 'block';
        };
    }
}
