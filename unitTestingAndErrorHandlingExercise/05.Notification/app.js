function notify(message) {
  let notDiv = document.getElementById('notification');
  notDiv.style.display = 'block'
  notDiv.textContent = message;
  notDiv.addEventListener('click', ()=> {
    notDiv.style.display = 'none'
  })
}