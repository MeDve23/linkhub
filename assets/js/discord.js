document.addEventListener("DOMContentLoaded", function() {
    var overlay = document.getElementById("overlay");

    overlay.addEventListener("click", function() {
        const userId = '985812941767069786';
        
        const unixEpochTime = 237634560000;

        fetch(`https://discord-lookup-api-alpha.vercel.app/v1/user/${userId}`)
            .then(response => response.json())
            .then(data => {
                const { avatar, global_name } = data;
                const profilePicture = document.createElement('img');
                profilePicture.src = avatar.link;
                profilePicture.alt = 'Profile Picture';
                const blurredBox = document.createElement('div');
                blurredBox.classList.add('blurred-box');
                const heading = document.createElement('h2');
                heading.textContent = global_name;
                blurredBox.appendChild(profilePicture);
                blurredBox.appendChild(heading);
                document.body.appendChild(blurredBox);
                const fakeActivity = document.createElement('div');
                fakeActivity.textContent = 'Playing A Game';
                fakeActivity.style.color  = 'white';
                blurredBox.appendChild(fakeActivity);
                const gameDetails = document.createElement('div');
                gameDetails.classList.add('game-details');
                const gameImage = document.createElement('img');
                gameImage.src = 'https://cdn.pfps.gg/pfps/58680-pedro.gif'; // Placeholder image URL
                gameImage.alt = 'Game Image';
                gameImage.style.width = '50px'; 
                gameImage.style.height = '50px'; 
                gameDetails.appendChild(gameImage);
                const leftContent = document.createElement('div');
                leftContent.classList.add('left-content');
                const gameName = document.createElement('p');
                gameName.textContent = 'Fivem Client';
                gameName.style.color = 'white';
                leftContent.appendChild(gameName);
                const { duration, characterCount } = formatEpochToDuration(unixEpochTime);
                const epochTimer = document.createElement('p');
                epochTimer.textContent = `for ${duration}`;
                if (characterCount > 10) {
                    epochTimer.style.fontSize = '12px'; 
                } else {
                    epochTimer.style.fontSize = '16px'; 
                }

                epochTimer.style.color = 'white';
                leftContent.appendChild(epochTimer);
                gameDetails.appendChild(leftContent);
                blurredBox.appendChild(gameDetails);
                const linksContainer = createLinks();
                blurredBox.appendChild(linksContainer);
            })
            .catch(error => {
                console.error('Error fetching user information:', error);
            });
    });
});


function formatEpochToDuration(epoch) {
    const currentDate = new Date();
    const elapsedTimeInSeconds = Math.abs(currentDate.getTime() / 1000 - epoch);

    const days = Math.floor(elapsedTimeInSeconds / (3600 * 24));
    const hours = Math.floor((elapsedTimeInSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((elapsedTimeInSeconds % 3600) / 60);

    let formattedDuration = '';

    if (days > 0) {
        if (days < 10000) { 
            formattedDuration += days.toLocaleString('en-US') + (days === 1 ? ' day' : ' days') + '.';
        } else {
            return { duration: days.toLocaleString('en-US') + ' days.', characterCount: 0 }; // Return only days
        }
    }
    
    if (hours > 0) {
        formattedDuration += hours.toLocaleString('en-US') + (hours === 1 ? ' hour' : ' hours') + '.';
    }

    if (minutes > 0) {
        formattedDuration += minutes.toLocaleString('en-US') + (minutes === 1 ? ' minute' : ' minutes') + '.';
    }

    const characterCount = formattedDuration.length;

    return { duration: formattedDuration.trim(), characterCount };
}
