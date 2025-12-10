// --- 1. Select Elements ---
const openLogin = document.getElementById('openLogin');
const modal = document.getElementById('authModal');
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const authForm = document.getElementById('authForm');
const modalSwitch = document.getElementById('modalSwitch');
const confirmWrapper = document.getElementById('confirmWrapper');
const confirmInput = document.getElementById('confirmPassword');

// --- 2. Modal Functions ---

// Function to open the modal
function showModal(mode) {
    modal.style.display = 'flex'; // Force it to show
    modal.setAttribute('aria-hidden', 'false');
    authForm.dataset.mode = mode; // Set mode to 'login' or 'signup'

    if (mode === 'signup') {
        modalTitle.innerText = 'Sign Up';
        // Show Confirm Password field
        confirmWrapper.style.display = 'block';
        confirmInput.required = true;
        // Update the bottom text
        if (modalSwitch) {
            modalSwitch.innerHTML = 'Already have an account? <a href="#" id="modalSwitchLink">Login</a>';
        }
    } else {
        modalTitle.innerText = 'Login';
        // Hide Confirm Password field
        confirmWrapper.style.display = 'none';
        confirmInput.required = false;
        confirmInput.value = ''; // Clear it
        // Update the bottom text
        if (modalSwitch) {
            modalSwitch.innerHTML = "Don't have an account? <a href='#' id='modalSwitchLink'>Sign up</a>";
        }
    }

    // Re-attach the click listener to the "Sign up / Login" link at the bottom
    const newLink = document.getElementById('modalSwitchLink');
    if (newLink) {
        newLink.addEventListener('click', (e) => {
            e.preventDefault();
            const nextMode = mode === 'signup' ? 'login' : 'signup';
            showModal(nextMode);
        });
    }
}

// Function to close the modal
function hideModal() {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    authForm.reset();
}

// --- 3. Event Listeners ---

// Open Modal when "LOGIN" is clicked on the main screen
openLogin.addEventListener('click', () => showModal('login'));

// Close Modal when 'X' is clicked
closeModal.addEventListener('click', hideModal);

// Close Modal when clicking outside the box
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        hideModal();
    }
});

// --- 4. Handle Form Submission (The Important Part) ---
authForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Stop the form from reloading immediately
    
    const mode = this.dataset.mode;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (mode === 'signup') {
        // Simple Sign Up Logic
        const confirm = confirmInput.value;
        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }
        alert("Account created successfully! Please Login.");
        showModal('login'); // Switch back to login mode
    } else {
        // --- LOGIN LOGIC ---
        // We removed the 'invalid credentials' check so you can test easily.
        // It now accepts ANY username/password.
        
        console.log("Logging in as: " + username);
        
        // Redirect to your new home page
        window.location.href = 'home.html'; 
    }
});