document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const celebration = document.getElementById('celebration');
    const shyText = document.querySelector('.shy-text');

    // "No" button runaway logic
    const moveNoBtn = (e) => {
        // Get dimensions
        const noBtnRect = noBtn.getBoundingClientRect();
        const yesBtnRect = yesBtn.getBoundingClientRect();

        // Center of the Yes button
        const yesCenterX = yesBtnRect.left + yesBtnRect.width / 2;
        const yesCenterY = yesBtnRect.top + yesBtnRect.height / 2;

        // Calculate a random position around the Yes button
        // Radius between 100px and 250px to keep it near but not overlapping
        const minRadius = 100;
        const maxRadius = 300;

        // Generate random angle and distance
        const angle = Math.random() * Math.PI * 2;
        const distance = minRadius + Math.random() * (maxRadius - minRadius);

        let newX = yesCenterX + Math.cos(angle) * distance - (noBtnRect.width / 2);
        let newY = yesCenterY + Math.sin(angle) * distance - (noBtnRect.height / 2);

        // Clamp to window bounds with padding to ensure it stays on page
        const padding = 20;
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        newX = Math.max(padding, Math.min(newX, windowWidth - noBtnRect.width - padding));
        newY = Math.max(padding, Math.min(newY, windowHeight - noBtnRect.height - padding));

        // Apply fixed positioning
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;

        // Optional: Change text slightly for fun
        const shyTexts = ["Are you sure?", "Really?", "Think again!", "Just click Yes!"];
        shyText.textContent = shyTexts[Math.floor(Math.random() * shyTexts.length)];
    };

    // Desktop: hover
    noBtn.addEventListener('mouseover', moveNoBtn);

    // Mobile: touchstart (better than click for "running away")
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click
        moveNoBtn();
    });

    // "Yes" button click handler
    yesBtn.addEventListener('click', () => {
        // Show celebration overlay
        celebration.classList.remove('hidden');
        // Force reflow
        void celebration.offsetWidth;
        celebration.classList.add('visible');

        // Launch confetti
        launchConfetti();
    });

    function launchConfetti() {
        // Confetti configuration
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff4d6d', '#ffb4a2', '#ffffff']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff4d6d', '#ffb4a2', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});
