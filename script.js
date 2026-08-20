document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    alert('Thank you for reaching out! This message form is currently running as a static demonstration.');

    this.reset();
});