// Function to handle the button click event
function handleGreeting() {
    const button = document.getElementById('greetingBtn');
    const message = document.getElementById('greetingMessage');

    // 1. Set the content
    message.textContent = "Hello from Protdilow! We're glad you're here.";

    // 2. Make the message visible (removes the 'display: none;')
    message.classList.remove('hidden');

    // 3. Disable the button after click
    button.disabled = true;
    button.textContent = "Greeting Shown!";
}

// 4. Attach the function to the button
document.getElementById('greetingBtn').addEventListener('click', handleGreeting);