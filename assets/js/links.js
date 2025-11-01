const links = [
    
    { url: 'https://steamcommunity.com/id/MeDve_23', iconClass: 'fab fa-steam' },
    { url: 'https://www.twitch.tv/medvee_/about', iconClass: 'fab fa-twitch' },
    { url: 'https://github.com/MeDve23', iconClass: 'fab fa-github' }
];

function createLinks() {
    const linksContainer = document.createElement('div');
    linksContainer.classList.add('fake-activity-links');

    links.forEach(link => {
        const linkElement = document.createElement('a');
        linkElement.href = link.url;
        linkElement.target = '_blank'; 
        const iconElement = document.createElement('i');
        iconElement.className = link.iconClass; 
        linkElement.appendChild(iconElement);
        linksContainer.appendChild(linkElement);
    });

    return linksContainer;
}
