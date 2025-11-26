function myFunction() {
    var x = document.querySelector(".topnav");
    if (x.className === "topnav") {
        x.className += " responsive";
    } else {
        x.className = "topnav";
    }
}


function validateForm(event) {
   
    event.preventDefault(); 

  
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

   
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';

    let isValid = true;

    
    if (name.value.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters long.';
        isValid = false;
    }

    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailPattern.test(email.value)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

  
    if (message.value.trim() === '') {
        messageError.textContent = 'Message cannot be empty.';
        isValid = false;
    }
    if (isValid) {
        alert('Form submitted successfully!');
       
    }

    return isValid;
}
window.onload = function() {
    const dynamicContentDiv = document.getElementById('dynamic-content');
    const content = document.createElement('p');
    content.innerHTML = '<strong>Dynamic content loaded:</strong> This text appeared using JavaScript after the page loaded.';
    dynamicContentDiv.appendChild(content);
};