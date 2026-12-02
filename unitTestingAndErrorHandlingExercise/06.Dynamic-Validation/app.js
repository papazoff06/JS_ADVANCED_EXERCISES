function validate() {
    let inputRef = document.getElementById('email');
    inputRef.addEventListener('change', onChange);
    let validMailPatern = /^[a-z]+@[a-z]+\.[a-z]+$/

    function onChange(ev){
        let input = inputRef.value;
        if(!validMailPatern.test(input)){
            inputRef.className = 'error';
        }else{
            inputRef.classList.remove('error');
        }
    }

}