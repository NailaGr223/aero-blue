const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('leila-mode');
    
    if (body.classList.contains('leila-mode')) {
        toggleBtn.innerHTML = '💻 L';
        localStorage.setItem('theme', 'leila');
    } else {
        toggleBtn.innerHTML = '🛫 N';
        localStorage.setItem('theme', 'naila');
    }
});

// Load saved preference
if (localStorage.getItem('theme') === 'leila') {
    body.classList.add('leila-mode');
    toggleBtn.innerHTML = '💻 L';
} else {
    toggleBtn.innerHTML = '🛫 N';
}