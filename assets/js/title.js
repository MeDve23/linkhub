function animateSpecialTitle(specialTitles, speed) {
    let index = 0;
    const titlesLength = specialTitles.length;
    

    const interval = setInterval(() => {
      document.title = specialTitles[index];
      index = (index + 1) % titlesLength;
    }, speed);
}

animateSpecialTitle(["_", "_R", "_R3", "_R3v", "_R3vi", "_R3vil", "_R3vil0",], 500); // Change the titles and speed as needed
