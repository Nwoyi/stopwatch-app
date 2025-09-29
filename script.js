// Time variables
let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timer = null;
let isRunning = false;
let lapCount = 0;

// Get HTML elements
let timeDisplay = document.querySelector('.time-display');
let millisecondsDisplay = document.querySelector('.milliseconds');
let startButton = document.getElementById('start');
let stopButton = document.getElementById('stop');
let resetButton = document.getElementById('reset');
let lapButton = document.getElementById('lap');
let lapList = document.getElementById('lapTimes');
let themeButton = document.getElementById('themeButton');

// Theme toggle
themeButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    themeButton.textContent = document.body.classList.contains('dark-theme') ? '🌑' : '💡';
});

// Add leading zeros
function addZero(number) {
    if(number < 10) {
        return "0" + number;
    }
    return number;
}

// Add leading zeros for milliseconds
function addMilliseconds(number) {
    if(number < 10) return "00" + number;
    if(number < 100) return "0" + number;
    return number;
}

// Update display
function showTime() {
    timeDisplay.innerHTML = `${addZero(hours)}:${addZero(minutes)}:${addZero(seconds)}<span class="milliseconds">.${addMilliseconds(milliseconds)}</span>`;
}

// Format time for lap display
function formatTime() {
    return `${addZero(hours)}:${addZero(minutes)}:${addZero(seconds)}.${addMilliseconds(milliseconds)}`;
}

// Count time
function countTime() {
    milliseconds += 10;
    
    if(milliseconds === 1000) {
        milliseconds = 0;
        seconds++;
        
        if(seconds === 60) {
            seconds = 0;
            minutes++;
            
            if(minutes === 60) {
                minutes = 0;
                hours++;
            }
        }
    }
    showTime();
}

// Add lap time
function addLap() {
    lapCount++;
    const li = document.createElement('li');
    li.textContent = `Lap ${lapCount}: ${formatTime()}`;
    lapList.insertBefore(li, lapList.firstChild);
}

// Start button
startButton.addEventListener('click', function() {
    if(!isRunning) {
        isRunning = true;
        timer = setInterval(countTime, 10); // Update every 10ms for milliseconds
        startButton.disabled = true;
        lapButton.disabled = false;
    }
});

// Stop button
stopButton.addEventListener('click', function() {
    if(isRunning) {
        clearInterval(timer);
        isRunning = false;
        startButton.disabled = false;
        lapButton.disabled = true;
    }
});

// Lap button
lapButton.addEventListener('click', function() {
    if(isRunning) {
        addLap();
    }
});

// Reset button
resetButton.addEventListener('click', function() {
    clearInterval(timer);
    isRunning = false;
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    lapCount = 0;
    lapList.innerHTML = '';
    showTime();
    startButton.disabled = false;
    lapButton.disabled = true;
});
