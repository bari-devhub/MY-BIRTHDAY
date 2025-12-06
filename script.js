 // Array of emojis for the celebration effect
        const emojis = ['🎂', '🎁', '🎈', '🎊', '🥳', '✨', '👑', '🍾'];
        let celebrationInterval; // Variable to hold the interval reference

        function createCelebrationParticle() {
            const particle = document.createElement('div');
            particle.className = 'celebration-particle';
            particle.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            
            // Random start position near the bottom of the screen
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.bottom = `${-20 - Math.random() * 50}px`; 
            
            // Random animation duration and delay
            particle.style.animationDuration = `${3 + Math.random() * 3}s`;
            particle.style.animationDelay = `${Math.random() * 0.5}s`; 

            document.body.appendChild(particle);

            // Remove the particle after the animation ends to free up memory
            particle.addEventListener('animationend', () => {
                particle.remove();
            });
        }

        function triggerCelebration() {
            // 🛑 CORE FIX: Hide the entire countdown section
            document.querySelector('.countdown-timer').style.display = 'none';

            // Change the main title
            document.querySelector('.top-header h1').innerHTML = "HAPPY BIRTHDAY TO ME 🎉";
            
            // Update the main message
            document.querySelector('.birthday-message h2').innerHTML = "IT IS YOUR DAY, ABDUL BARI KHAN!";
            document.querySelector('.birthday-message p').innerHTML = "The long-awaited moment has arrived! Wishing you a year of immense success, happiness, and prosperity. Let the celebrations begin!";
            
            // Stop the subtle ambient particles
            document.querySelectorAll('.particle').forEach(p => p.style.display = 'none');

            // 🔑 NEW: Start an interval to continuously launch emojis 🔑
            const launchBatch = () => {
                for (let i = 0; i < 5; i++) { // Launch a small batch of 5 emojis every half second
                    setTimeout(createCelebrationParticle, i * 100); 
                }
            };

            // Run the batch launch every 500 milliseconds (0.5 second) for continuous flow
            celebrationInterval = setInterval(launchBatch, 500); 
        }

        // --- JavaScript Countdown Logic ---
        var today = new Date();
        var currentYear = today.getFullYear();
        
        // Define the target birthday date (Dec 12th)
        var birthdayDate = new Date("Dec 12, " + currentYear + " 00:00:00");

        // Set the countdown for the next December 12th (Handles cases past Dec 12)
        if (today.getMonth() == 11 && today.getDate() > 12) { 
            birthdayDate = new Date("Dec 12, " + (currentYear + 1) + " 00:00:00");
        }

        var countDownDate = birthdayDate.getTime();
        
        // Check if today IS the birthday (Month is 11 for December, Day is 12)
        const isBirthdayToday = (today.getMonth() === 11 && today.getDate() === 12);
        
        if (isBirthdayToday) {
            // If it's the birthday, change the header text and start the continuous celebration
            document.querySelector('.inner-header h1').innerHTML = "CELEBRATION TIME!";
            triggerCelebration();
        } else {
            // If it's not the birthday, start the countdown
            var x = setInterval(function() {
                var now = new Date().getTime();
                var distance = countDownDate - now;

                var days = Math.floor(distance / (1000 * 60 * 60 * 24));
                var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                var seconds = Math.floor((distance % (1000 * 60)) / 1000);

                // Display the result
                document.getElementById("days").innerHTML = days;
                document.getElementById("hours").innerHTML = hours;
                document.getElementById("minutes").innerHTML = minutes;
                document.getElementById("seconds").innerHTML = seconds;

                // If the countdown is finished (it just became December 12th)
                if (distance < 0) {
                    clearInterval(x);
                    document.querySelector('.inner-header h1').innerHTML = "CELEBRATION TIME!";
                    // Start the continuous celebration
                    triggerCelebration();
                }
            }, 1000);
        }