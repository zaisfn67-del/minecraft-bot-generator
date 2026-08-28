// State Management
const state = {
    currentScreen: 0,
    botName: '',
    mcVersion: '',
    serverPassword: '',
    tasksCompleted: {
        subscribe: false,
        like: false
    }
};

const screens = [
    'screen-welcome',
    'screen-step1',
    'screen-step2',
    'screen-step3',
    'screen-step4',
    'screen-final'
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateStepIndicator();
    addEventListeners();
}

function addEventListeners() {
    // Bot name character counter
    const botNameInput = document.getElementById('bot-name');
    if (botNameInput) {
        botNameInput.addEventListener('input', updateCharCount);
    }
}

function updateCharCount() {
    const input = document.getElementById('bot-name');
    const count = document.getElementById('char-count');
    if (count) {
        count.textContent = input.value.length;
    }
}

function togglePasswordVisibility() {
    const input = document.getElementById('server-password');
    const checkbox = document.getElementById('show-password');
    if (input && checkbox) {
        input.type = checkbox.checked ? 'text' : 'password';
    }
}

// Screen Navigation
function goToScreen(screenIndex) {
    if (screenIndex >= 0 && screenIndex < screens.length) {
        state.currentScreen = screenIndex;
        updateScreenDisplay();
    }
}

function nextScreen() {
    if (state.currentScreen < screens.length - 1) {
        state.currentScreen++;
        updateScreenDisplay();
    }
}

function previousScreen() {
    if (state.currentScreen > 0) {
        state.currentScreen--;
        updateScreenDisplay();
    }
}

function updateScreenDisplay() {
    screens.forEach((screenId, index) => {
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.remove('active');
        }
    });

    const currentScreen = document.getElementById(screens[state.currentScreen]);
    if (currentScreen) {
        currentScreen.classList.add('active');
    }

    updateStepIndicator();
    window.scrollTo(0, 0);
}

function updateStepIndicator() {
    const dots = document.querySelectorAll('.step-indicator .dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === state.currentScreen) {
            dot.classList.add('active');
        }
    });
}

// Form Validation
function validateAndNext(step) {
    switch(step) {
        case 1:
            if (validateBotName()) {
                state.botName = document.getElementById('bot-name').value;
                nextScreen();
            }
            break;
        case 2:
            if (validateMCVersion()) {
                state.mcVersion = document.getElementById('mc-version').value;
                nextScreen();
            }
            break;
        case 3:
            state.serverPassword = document.getElementById('server-password').value;
            nextScreen();
            break;
        case 4:
            if (validateVerification()) {
                nextScreen();
                startDeployment();
            }
            break;
    }
}

function validateBotName() {
    const botName = document.getElementById('bot-name').value.trim();
    if (!botName) {
        showErrorMessage('Please enter a bot name!');
        return false;
    }
    if (botName.length < 2) {
        showErrorMessage('Bot name must be at least 2 characters long!');
        return false;
    }
    return true;
}

function validateMCVersion() {
    const version = document.getElementById('mc-version').value;
    if (!version) {
        showErrorMessage('Please select a Minecraft version!');
        return false;
    }
    return true;
}

function validateVerification() {
    if (!state.tasksCompleted.subscribe || !state.tasksCompleted.like) {
        showErrorMessage('Please complete both verification tasks!');
        return false;
    }
    return true;
}

function showErrorMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff1744, #ff4500);
        color: white;
        padding: 1rem 2rem;
        border-radius: 0.5rem;
        z-index: 1000;
        animation: slideInRight 0.4s ease-out;
        box-shadow: 0 8px 20px rgba(255, 23, 68, 0.4);
    `;
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.style.animation = 'slideOutRight 0.4s ease-out';
        setTimeout(() => alertDiv.remove(), 400);
    }, 3000);
}

// Skip Password Step
function skipAndNext(step) {
    if (step === 3) {
        state.serverPassword = '';
        nextScreen();
    }
}

// YouTube Verification Tasks
function markTaskComplete(taskName) {
    // Mark task as complete
    state.tasksCompleted[taskName] = true;
    
    // Update UI
    const taskId = `task-${taskName}`;
    const taskElement = document.getElementById(taskId);
    if (taskElement) {
        taskElement.classList.add('completed');
    }

    // Enable verify button if both tasks are complete
    updateVerifyButtonState();
}

function updateVerifyButtonState() {
    const verifyBtn = document.getElementById('verify-btn');
    if (verifyBtn) {
        const allComplete = state.tasksCompleted.subscribe && state.tasksCompleted.like;
        verifyBtn.disabled = !allComplete;
        
        if (allComplete) {
            verifyBtn.style.boxShadow = '0 8px 20px rgba(255, 107, 53, 0.4)';
        }
    }
}

// Deployment Animation
function startDeployment() {
    const statusText = document.getElementById('status-text');
    const loadingAnim = document.getElementById('loading-anim');
    const terminalLines = document.getElementById('terminal-lines');

    if (statusText) {
        statusText.textContent = 'Initializing bot deployment...';
    }

    // Simulate deployment steps
    const deploymentSteps = [
        { delay: 1000, text: 'Loading bot configuration...' },
        { delay: 2000, text: `Connecting to Minecraft server v${state.mcVersion}...` },
        { delay: 3000, text: `Authenticating bot "${state.botName}"...` },
        { delay: 4000, text: 'Establishing connection to server...' },
        { delay: 5000, text: 'Loading bot modules and plugins...' },
        { delay: 6000, text: 'Initializing AI engine...' },
        { delay: 7000, text: 'Syncing world data...' },
        { delay: 8000, text: 'Bot online and ready!' }
    ];

    deploymentSteps.forEach(step => {
        setTimeout(() => {
            const line = document.createElement('div');
            line.className = 'terminal-line';
            line.innerHTML = `<span class="prompt">$</span><span>${step.text}</span>`;
            if (terminalLines) {
                terminalLines.appendChild(line);
            }
        }, step.delay);
    });

    // Show success message after deployment
    setTimeout(() => {
        if (loadingAnim) {
            loadingAnim.style.display = 'none';
        }
        showSuccessMessage();
    }, 9000);
}

function showSuccessMessage() {
    const successMsg = document.getElementById('success-msg');
    const terminalBox = document.querySelector('.terminal-box');

    if (terminalBox) {
        terminalBox.style.opacity = '0.3';
    }

    if (successMsg) {
        successMsg.classList.remove('hidden');
        
        // Populate success info
        const botNameEl = document.getElementById('final-bot-name');
        const versionEl = document.getElementById('final-version');
        
        if (botNameEl) {
            botNameEl.textContent = state.botName || 'Your Bot';
        }
        if (versionEl) {
            versionEl.textContent = state.mcVersion || '1.20';
        }
    }
}

function resetAndRestart() {
    // Reset state
    state.currentScreen = 0;
    state.botName = '';
    state.mcVersion = '';
    state.serverPassword = '';
    state.tasksCompleted = {
        subscribe: false,
        like: false
    };

    // Reset form fields
    const botNameInput = document.getElementById('bot-name');
    if (botNameInput) {
        botNameInput.value = '';
        document.getElementById('char-count').textContent = '0';
    }

    const mcVersionInput = document.getElementById('mc-version');
    if (mcVersionInput) {
        mcVersionInput.value = '';
    }

    const passwordInput = document.getElementById('server-password');
    if (passwordInput) {
        passwordInput.value = '';
    }

    const showPasswordCheckbox = document.getElementById('show-password');
    if (showPasswordCheckbox) {
        showPasswordCheckbox.checked = false;
    }

    // Reset verification tasks
    const subscriberTask = document.getElementById('task-subscribe');
    const likeTask = document.getElementById('task-like');
    if (subscriberTask) {
        subscriberTask.classList.remove('completed');
    }
    if (likeTask) {
        likeTask.classList.remove('completed');
    }

    // Reset verification button
    const verifyBtn = document.getElementById('verify-btn');
    if (verifyBtn) {
        verifyBtn.disabled = true;
    }

    // Reset final screen
    const successMsg = document.getElementById('success-msg');
    if (successMsg) {
        successMsg.classList.add('hidden');
    }

    const terminalBox = document.querySelector('.terminal-box');
    if (terminalBox) {
        terminalBox.style.opacity = '1';
    }

    const terminalLines = document.getElementById('terminal-lines');
    if (terminalLines) {
        terminalLines.innerHTML = '';
    }

    const loadingAnim = document.getElementById('loading-anim');
    if (loadingAnim) {
        loadingAnim.style.display = 'flex';
    }

    // Go back to welcome screen
    updateScreenDisplay();
}

// Add CSS animations if not already present
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);