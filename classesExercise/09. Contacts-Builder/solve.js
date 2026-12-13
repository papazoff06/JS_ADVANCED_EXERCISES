class Contact{
    firstName;
    lastName;
    phone;
    email;
    
    constructor(firstName, lastName, phone, email){
        this.firstName = firstName;
        this.lastName = lastName;
        this.phone = phone;
        this.email = email;
        this._online = false;
    }

    get online(){
        return this._online;
    }

    
    set online(value) {
        this._online = value;
        if (this.divTitle) {
            if (value) {
                this.divTitle.classList.add('online');
            } else {
                this.divTitle.classList.remove('online');
            }
        }
}

    render(id){
        let resultRef = document.getElementById(id)
  
        let article = document.createElement('article');
        this.divTitle = document.createElement('div');
        this.divTitle.className = 'title';

        if (this.online) {
        this.divTitle.classList.add('online');
        }

        let button = document.createElement('button');
        button.textContent = '\u2139';
        button.addEventListener('click', () => {divInfo.style.display = divInfo.style.display === 'none' ? 'block' : 'none';
})
        this.divTitle.textContent = this.firstName + ' ' +  this.lastName;
        this.divTitle.appendChild(button);
        let divInfo = document.createElement('div');
        divInfo.className = 'info';
        let spanPhone = document.createElement('span');
        let spanEmail = document.createElement('span');
        spanPhone.textContent = `\u260E ${this.phone}`;
        spanEmail.textContent = `\u2709 ${this.email}`;
        divInfo.appendChild(spanPhone); 
        divInfo.appendChild(spanEmail);
        divInfo.style.display = 'none';
        article.appendChild(this.divTitle);
        article.appendChild(divInfo); 
        resultRef.appendChild(article);
    }

}


let contacts = [
  new Contact("Ivan", "Ivanov", "0888 123 456", "i.ivanov@gmail.com"),
  new Contact("Maria", "Petrova", "0899 987 654", "mar4eto@abv.bg"),
  new Contact("Jordan", "Kirov", "0988 456 789", "jordk@gmail.com")
];
contacts.forEach(c => c.render('main'));

// After 1 second, change the online status to true
setTimeout(() => contacts[1].online = true, 2000);
