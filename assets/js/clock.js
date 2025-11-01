function updateClock() {
    var now = new Date();
    var options = {
        timeZone: 'Europe/Bucharest',
        hour: 'numeric',
        minute: 'numeric'
    };
    var timeString = now.toLocaleTimeString('en-US', options);
    document.getElementById('clock').textContent = timeString;
    if (now.getHours() === 0 && now.getMinutes() === 0 && !isOverlayVisible()) {
        var specialMessageElement = document.createElement('div');
        specialMessageElement.id = 'specialMessage';
        specialMessageElement.textContent = "So this is what the end looks like... Beautiful. - Jacket";
        specialMessageElement.classList.add('special-message');
        document.body.appendChild(specialMessageElement);
        specialMessageElement.style.opacity = 1;
    }
}
function isOverlayVisible() {
    var overlay = document.getElementById('overlay');
    if (overlay) {
        var overlayComputedStyle = window.getComputedStyle(overlay);
        return overlayComputedStyle.display !== 'none';
    }
    return false;
}

setInterval(updateClock, 1000);
