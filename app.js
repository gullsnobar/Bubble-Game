 
        let timer = 60;
        let score = 0;
        let hitrn = 0;
        let gameInterval;

        function makeBubble() {
            const pbottom = document.querySelector("#pbottom");
            let clutter = "";
            
            // Create 120 bubbles with random numbers 0-9
            for (let i = 1; i <= 120; i++) {
                const num = Math.floor(Math.random() * 10);
                // Random colors for bubbles
                const colors = [
                    'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                    'linear-gradient(135deg, #4ecdc4, #44a08d)',
                    'linear-gradient(135deg, #45b7d1, #96c93d)',
                    'linear-gradient(135deg, #f093fb, #f5576c)',
                    'linear-gradient(135deg, #4facfe, #00f2fe)',
                    'linear-gradient(135deg, #a8edea, #fed6e3)',
                    'linear-gradient(135deg, #ffecd2, #fcb69f)',
                    'linear-gradient(135deg, #667eea, #764ba2)',
                    'linear-gradient(135deg, #f093fb, #f5576c)',
                    'linear-gradient(135deg, #ffd89b, #19547b)'
                ];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                
                clutter += `<div class="bubble" style="background: ${randomColor};">${num}</div>`;
            }
            
            pbottom.innerHTML = clutter;
        }

        function getNewHit() {
            hitrn = Math.floor(Math.random() * 10);
            document.querySelector("#hitval").textContent = hitrn;
        }

        function increaseScore() {
            score += 10;
            document.querySelector("#scoreval").textContent = score;
        }

        function runTimer() {
            gameInterval = setInterval(function() {
                if (timer > 0) {
                    timer--;
                    document.querySelector("#timerval").textContent = timer;
                } else {
                    clearInterval(gameInterval);
                    gameOver();
                }
            }, 1000);
        }

        function gameOver() {
            document.querySelector("#pbottom").innerHTML = `<h1 style="text-align: center; color: #666; grid-column: 1 / -1; margin-top: 100px;">Game Over! Final Score: ${score}</h1>`;
            document.querySelector("#finalScore").textContent = score;
            document.querySelector("#gameOverModal").style.display = "flex";
        }

        function restartGame() {
            // Reset game variables
            timer = 60;
            score = 0;
            
            // Update display
            document.querySelector("#timerval").textContent = timer;
            document.querySelector("#scoreval").textContent = score;
            
            // Hide modal
            document.querySelector("#gameOverModal").style.display = "none";
            
            // Clear any existing interval
            if (gameInterval) {
                clearInterval(gameInterval);
            }
            
            // Start new game
            makeBubble();
            getNewHit();
            runTimer();
        }

        // Handle bubble clicks
        document.querySelector("#pbottom").addEventListener("click", function(dets) {
            if (dets.target.classList.contains("bubble")) {
                const clickedNum = Number(dets.target.textContent);
                if (clickedNum === hitrn) {
                    increaseScore();
                    makeBubble();
                    getNewHit();
                }
            }
        });

        // Initialize game
        makeBubble();
        getNewHit();
        runTimer();
 