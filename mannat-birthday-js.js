let stage = 0;
let revealedMoments = [];
let letterProgress = 0;
let typingInterval;

const fullLetter = `Mannat,

Over 1.5 years... can you believe it? 1.5 years of texts, of getting to know the most incredible person I've ever met. And somehow, every day, I fall a little more.

I know I'm not the most expressive person. I struggle to put my feelings into words sometimes. But you? You're always there. Always understanding. Always caring. Even when I don't say what I'm feeling, you somehow just... know.

The way you comfort me when my mind goes into overdrive, when I overthink everything - those long messages where you overexplain, breaking everything down until it makes sense? That's when I feel most seen, most understood. You don't just listen, you actually CARE. And that's so rare.

I'll be honest - sometimes I look at you and wonder how someone like you is talking to someone like me. Your beauty, inside and out, makes me feel insecure in the best way possible. Like, how did I get this lucky? How is someone this amazing, this understanding, this mature and sweet and caring... how are YOU in my life?

You're on my mind from the moment I wake up to that goodnight text. Actually, you're on my mind even in my dreams. I genuinely cannot imagine anyone else. I don't WANT anyone else. It's you. It's always been you.

I care about you more than I know how to express. I want the best for you - every opportunity, every happiness, every dream you have. I want you to get everything you deserve and more. Your joy is my joy.

And I can't wait to finally meet you. Whether it's this year or next, when I finally get to see you in person, hear your voice (you know how much I love it, even if you avoid voice notes), actually be THERE with you... I think my heart might actually explode.

Until then, and even after, I just want you to know:

You're the best thing that's ever happened to me.
I love you from the bottom of my heart.
Happy Birthday, Mannat. 💝

Forever yours,
The person who waits for your texts every single day`;

const morningToNight = [
    {
        time: "Morning",
        text: "Every morning, before I even open my eyes fully, you're already on my mind. Waiting for that first text from you...",
        gradient: "linear-gradient(to bottom right, #fb923c, #f472b6)"
    },
    {
        time: "Throughout the Day",
        text: "You make everything better. Even the boring parts of my day feel special when I know I'll get to talk to you.",
        gradient: "linear-gradient(to bottom right, #fbbf24, #f97316)"
    },
    {
        time: "Late Nights",
        text: "When I overthink and spiral, you're there. Your long messages, the way you overexplain everything to calm my mind... it means everything.",
        gradient: "linear-gradient(to bottom right, #a78bfa, #6366f1)"
    },
    {
        time: "Before Sleep",
        text: "That goodnight text from you? It's the last thing I want to see before I close my eyes. You're my last thought every single night.",
        gradient: "linear-gradient(to bottom right, #6366f1, #9333ea)"
    }
];

function createStars(count) {
    const starsDiv = document.createElement('div');
    starsDiv.className = 'stars';
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (1 + Math.random() * 2) + 's';
        starsDiv.appendChild(star);
    }
    return starsDiv;
}

function createParticles() {
    const container = document.querySelector('.container');
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const colors = ['#fbcfe8', '#c084fc', '#fca5a5', '#a78bfa'];
        particle.style.background = `linear-gradient(to bottom right, ${colors[Math.floor(Math.random() * colors.length)]}, ${colors[Math.floor(Math.random() * colors.length)]})`;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = (Math.random() * 25 + 15) + 'px';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 5000);
    }
}

function createHearts() {
    const container = document.querySelector('.container');
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-10%';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }
}

function createSunflowers() {
    const container = document.querySelector('.container');
    for (let i = 0; i < 8; i++) {
        const sunflower = document.createElement('div');
        sunflower.className = 'sunflower';
        sunflower.innerHTML = '🌻';
        sunflower.style.left = (i * 12 + Math.random() * 10) + '%';
        sunflower.style.bottom = '-10%';
        sunflower.style.fontSize = (40 + Math.random() * 20) + 'px';
        sunflower.style.animationDelay = (i * 0.3) + 's';
        sunflower.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(sunflower);
        setTimeout(() => sunflower.remove(), 6000);
    }
}

function renderStage0() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container bg-stage-0">
            ${createStars(50).outerHTML}
            <div style="text-align: center; z-index: 10; max-width: 48rem;">
                <div style="position: relative; display: inline-block; margin-bottom: 2rem;">
                    <div class="icon animate-bounce" style="font-size: 8rem;">🎁</div>
                    <div style="position: absolute; top: -1rem; right: -1rem; font-size: 3rem;" class="animate-spin">✨</div>
                </div>
                <div style="margin-bottom: 2rem;">
                    <h1 class="title text-white animate-pulse">For Mannat</h1>
                    <p class="text-pink" style="font-size: 1.875rem; margin-bottom: 1rem; animation-delay: 0.3s;" class="animate-fadeIn">
                        The person who's been on my mind for over 1.5 years
                    </p>
                    <p class="text-white" style="font-size: 1.25rem; opacity: 0.8; font-style: italic; animation-delay: 0.6s;" class="animate-fadeIn">
                        "From morning texts to goodnights, you're everything"
                    </p>
                </div>
                <button class="btn animate-pulse" onclick="nextStage()">Open Your Gift 🌻💝</button>
            </div>
        </div>
    `;
}

function renderStage1() {
    createParticles();
    createSunflowers();
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container bg-stage-1">
            <div class="card" style="animation-delay: 0s;" class="animate-fadeIn">
                <div style="margin-bottom: 2rem;">
                    <div style="font-size: 5rem; margin-bottom: 1rem;" class="animate-bounce">🎂</div>
                    <div style="font-size: 3rem;" class="animate-pulse">✨</div>
                </div>
                <h1 class="title text-white animate-fadeIn">Happy Birthday, Mannat! 🌻🎂</h1>
                <div style="margin: 2rem 0; color: rgba(255,255,255,0.9); font-size: 1.125rem; line-height: 1.75;">
                    <p style="animation-delay: 0.3s;" class="animate-fadeIn">January 30th, 2026</p>
                    <p style="font-size: 1.5rem; color: #fbcfe8; margin: 1rem 0; animation-delay: 0.6s;" class="animate-fadeIn">
                        I wanted to do something special for you today.
                    </p>
                    <p style="animation-delay: 0.9s;" class="animate-fadeIn">
                        Not just wish you happy birthday, but actually <span style="color: #fda4af; font-weight: bold;">show you</span> what you mean to me.
                    </p>
                    <p style="color: #fda4af; font-weight: 600; margin-top: 1rem; animation-delay: 1.2s;" class="animate-fadeIn">
                        Because honestly? Words have never been my strong suit.<br>But for you, I'll try. 💕
                    </p>
                </div>
                <button class="btn btn-yellow" onclick="nextStage()">Continue 🌻💝</button>
            </div>
        </div>
    `;
}

function renderStage2() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container bg-stage-2">
            <div style="max-width: 80rem; width: 100%; padding: 1rem;">
                <h2 class="title text-white animate-fadeIn" style="text-align: center; margin-bottom: 2rem;">
                    From Morning to Night 🌅🌙
                </h2>
                <p class="text-pink animate-fadeIn" style="text-align: center; font-size: 1.5rem; margin-bottom: 3rem; animation-delay: 0.3s;">
                    You're on my mind every single moment...
                </p>
                <div class="moment-grid">
                    ${morningToNight.map((moment, i) => `
                        <div class="moment-card" 
                             style="background: ${moment.gradient}; ${revealedMoments.includes(i) ? 'transform: scale(1);' : 'transform: scale(0.95); opacity: 0.8;'}"
                             onclick="revealMoment(${i})">
                            <div style="font-size: 4rem; margin-bottom: 1rem;" class="animate-pulse">
                                ${revealedMoments.includes(i) ? ['🌅', '☕', '🌙', '🌙'][i] : '⭐'}
                            </div>
                            <h3 style="font-size: 1.5rem; font-weight: bold; color: white; margin-bottom: 1rem;">
                                ${moment.time}
                            </h3>
                            ${revealedMoments.includes(i) ? `
                                <p style="color: white; font-size: 1.125rem; font-weight: 500; text-align: center; line-height: 1.75;" class="animate-fadeIn">
                                    ${moment.text}
                                </p>
                            ` : `
                                <p style="color: rgba(255,255,255,0.8); font-size: 0.875rem;">Click to reveal 💭</p>
                            `}
                        </div>
                    `).join('')}
                </div>
                ${revealedMoments.length === 4 ? `
                    <div style="text-align: center; margin-top: 3rem;" class="animate-fadeIn">
                        <p class="text-pink" style="font-size: 1.5rem; margin-bottom: 1.5rem;">
                            24/7, 365 days... you never leave my thoughts 💭💕
                        </p>
                        <button class="btn btn-yellow" onclick="nextStage()">I need to tell you something... 🌻💌</button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function renderStage3() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container bg-stage-3" style="padding: 3rem 1rem;">
            <div class="card card-white">
                <div style="display: flex; justify-content: center; margin-bottom: 1.5rem;">
                    <div style="font-size: 4rem; color: #f43f5e;" class="animate-pulse">❤️</div>
                </div>
                <div style="max-width: none;">
                    <pre class="letter" id="letterText"></pre>
                </div>
                <div id="continueBtn"></div>
            </div>
        </div>
    `;
    
    startTyping();
}

function startTyping() {
    const letterText = document.getElementById('letterText');
    const continueBtn = document.getElementById('continueBtn');
    
    typingInterval = setInterval(() => {
        if (letterProgress < fullLetter.length) {
            letterText.textContent = fullLetter.substring(0, letterProgress);
            if (letterProgress < fullLetter.length - 10) {
                letterText.innerHTML += '<span class="cursor">|</span>';
            }
            letterProgress += 2;
        } else {
            clearInterval(typingInterval);
        }
        
        if (letterProgress >= fullLetter.length - 10 && continueBtn.innerHTML === '') {
            continueBtn.innerHTML = `
                <div style="text-align: center; margin-top: 2.5rem;" class="animate-fadeIn">
                    <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 1rem;">
                        <div style="font-size: 2rem; color: #f43f5e;" class="animate-pulse">❤️</div>
                        <div style="font-size: 2.5rem; color: #ec4899;" class="animate-pulse" style="animation-delay: 0.2s;">❤️</div>
                        <div style="font-size: 2rem; color: #f43f5e;" class="animate-pulse" style="animation-delay: 0.4s;">❤️</div>
                    </div>
                    <button class="btn" onclick="nextStage()">One More Thing... 🌻🌟</button>
                </div>
            `;
        }
    }, 30);
}

function renderStage4() {
    const app = document.getElementById('app');
    const canvas = document.getElementById('starCanvas');
    canvas.style.display = 'block';
    
    app.innerHTML = `
        <div class="container bg-stage-4">
            <div style="position: relative; z-index: 10; text-align: center; max-width: 64rem; padding: 1rem;">
                <div style="margin-bottom: 2rem;">
                    <div style="font-size: 6rem; margin-bottom: 1.5rem;" class="animate-pulse">⭐</div>
                    <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 1.5rem;">
                        <div style="font-size: 3rem;" class="animate-bounce">✨</div>
                        <div style="font-size: 4rem; animation-delay: 0.2s;" class="animate-bounce">✨</div>
                        <div style="font-size: 3rem; animation-delay: 0.4s;" class="animate-bounce">✨</div>
                    </div>
                </div>
                
                <h1 class="title title-gradient animate-fadeIn" style="font-size: 5rem; margin-bottom: 2rem;">
                    Make a Wish, Mannat 🌠
                </h1>
                
                <div style="margin-bottom: 2rem;">
                    <p class="text-white animate-fadeIn" style="font-size: 2rem; margin-bottom: 1.5rem; animation-delay: 0.5s;">
                        Whatever you wish for, I hope it comes true.
                    </p>
                    <p class="text-pink animate-fadeIn" style="font-size: 1.5rem; margin-bottom: 1.5rem; animation-delay: 1s;">
                        You deserve every bit of happiness this universe has to offer. 💫
                    </p>
                    <p class="text-rose animate-fadeIn" style="font-size: 1.25rem; margin-bottom: 1.5rem; animation-delay: 1.5s;">
                        And someday soon, when we finally meet...
                    </p>
                    <p class="text-rose animate-fadeIn" style="font-size: 1.5rem; font-weight: 600; animation-delay: 2s;">
                        I'll get to tell you all of this in person. 💕
                    </p>
                </div>

                <div class="card animate-fadeIn" style="padding: 2rem; animation-delay: 2.5s; margin: 3rem auto;">
                    <p style="font-size: 2rem; font-weight: bold; color: white; margin-bottom: 1rem;">
                        Happy Birthday, Mannat! 🎂✨
                    </p>
                    <p style="font-size: 1.25rem; color: #fbcfe8; margin-bottom: 1rem;">
                        Thank you for being you.
                    </p>
                    <p style="font-size: 1.125rem; color: rgba(255,255,255,0.9); font-style: italic;">
                        Thank you for being in my life.
                    </p>
                    <p style="font-size: 1.25rem; color: #fda4af; margin-top: 1.5rem; font-weight: 600;">
                        I love you. So much. 💝
                    </p>
                </div>

                <div style="margin-top: 3rem;" class="animate-fadeIn" style="animation-delay: 3s;">
                    <div style="display: flex; justify-content: center; gap: 0.75rem; margin-bottom: 1rem;">
                        <div style="font-size: 3rem; color: #f472b6;" class="animate-pulse">❤️</div>
                        <div style="font-size: 4rem; color: #fb7185; animation-delay: 0.3s;" class="animate-pulse">❤️</div>
                        <div style="font-size: 3rem; color: #f472b6; animation-delay: 0.6s;" class="animate-pulse">❤️</div>
                    </div>
                    <button class="btn btn-yellow" onclick="nextStage()">For You, Mannat 🌻💝</button>
                </div>
            </div>
        </div>
    `;
    
    animateStars();
}

function animateStars() {
    const canvas = document.getElementById('starCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars = Array.from({ length: 150 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.5,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random()
    }));
    
    function animate() {
        ctx.fillStyle = 'rgba(10, 5, 30, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
            
            star.opacity = Math.sin(Date.now() * 0.001 + star.x) * 0.5 + 0.5;
            star.y += star.speed;
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function renderStage5() {
    const canvas = document.getElementById('starCanvas');
    canvas.style.display = 'none';
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container bg-stage-5">
            <div style="position: absolute; inset: 0; overflow: hidden; pointer-events: none;">
                ${Array.from({ length: 30 }).map(() => `
                    <div class="animate-float-slow" style="
                        position: absolute;
                        left: ${Math.random() * 100}%;
                        top: ${Math.random() * 100}%;
                        font-size: ${30 + Math.random() * 40}px;
                        opacity: 0.3;
                        animation-delay: ${Math.random() * 5}s;
                        animation-duration: ${10 + Math.random() * 10}s;">
                        🌻
                    </div>
                `).join('')}
            </div>

            <div style="position: relative; z-index: 10; text-align: center; max-width: 80rem; padding: 1rem;">
                <div style="margin-bottom: 3rem;" class="animate-fadeIn">
                    <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 1.5rem;">
                        <div style="font-size: 5rem;" class="animate-bounce">🌻</div>
                        <div style="font-size: 5rem; animation-delay: 0.2s;" class="animate-bounce">🌻</div>
                        <div style="font-size: 5rem; animation-delay: 0.4s;" class="animate-bounce">🌻</div>
                    </div>
                </div>

                <h1 class="title title-sunflower animate-fadeIn" style="font-size: 6rem; margin-bottom: 3rem; animation-delay: 0.5s;">
                    You Are My Sunshine 🌻
                </h1>

                <div style="margin-bottom: 3rem;">
                    <p style="font-size: 2rem; color: #1f2937; font-weight: 600; margin-bottom: 2rem;" class="animate-fadeIn" style="animation-delay: 1s;">
                        Just like sunflowers turn to face the sun...
                    </p>
                    <p style="font-size: 1.875rem; color: #ea580c; margin-bottom: 2rem;" class="animate-fadeIn" style="animation-delay: 1.5s;">
                        My whole world turns towards you, Mannat.
                    </p>
                    <p style="font-size: 1.5rem; color: #374151; line-height: 1.75; max-width: 48rem; margin: 0 auto 2rem;" class="animate-fadeIn" style="animation-delay: 2s;">
                        You bring warmth to my coldest days, light to my darkest moments, and color to everything that was once gray.
                    </p>
                    <p style="font-size: 1.875rem; color: #a16207; font-weight: 600;" class="animate-fadeIn" style="animation-delay: 2.5s;">
                        You're not just in my life... you ARE my life. 💛
                    </p>
                </div>

                <div class="card-sunflower animate-fadeIn" style="padding: 2.5rem; margin: 3rem auto; max-width: 56rem; animation-delay: 3s;">
                    <div style="font-size: 4.5rem; margin-bottom: 1.5rem;">🌻</div>
                    <p style="font-size: 2rem; color: #1f2937; font-weight: bold; margin-bottom: 1.5rem;">
                        Happy 30th January, Mannat! 🎂
                    </p>
                    <p style="font-size: 1.5rem; color: #374151; margin-bottom: 1rem;">
                        May your birthday be as bright and beautiful as you make my every day.
                    </p>
                    <p style="font-size: 1.5rem; color: #ea580c; font-weight: 600; margin-bottom: 1.5rem;">
                        I love you more than words can express. 💝
                    </p>
                    <div style="display: flex; justify-content: center; gap: 1rem; font-size: 3.75rem;">
                        <span>🌻</span>
                        <span>💛</span>
                        <span>🌻</span>
                    </div>
                </div>

                <div class="animate-fadeIn" style="animation-delay: 3.5s;">
                    <p style="font-size: 1.5rem; color: #4b5563; margin-bottom: 1rem; font-style: italic;">
                        "Keep your face to the sunshine and you cannot see the shadows."
                    </p>
                    <p style="font-size: 1.25rem; color: #374151; margin-bottom: 2rem;">
                        You're my sunshine, Mannat. Always. 🌻☀️
                    </p>
                    <p style="font-size: 1.5rem; color: #1f2937; font-weight: 600;">
                        I hope you like this. Yours, Krishna. 📱💭
                    </p>
                </div>

                <div style="margin-top: 3rem; display: flex; justify-content: center; gap: 0.75rem;" class="animate-fadeIn" style="animation-delay: 4s;">
                    <div style="font-size: 4rem; color: #ec4899;" class="animate-pulse">❤️</div>
                    <div style="font-size: 4.5rem;">🌻</div>
                    <div style="font-size: 4rem; color: #ec4899;" class="animate-pulse">❤️</div>
                </div>
            </div>
        </div>
    `;
}

function revealMoment(index) {
    if (!revealedMoments.includes(index)) {
        revealedMoments.push(index);
        createHearts();
        createSunflowers();
        renderStage2();
    }
}

function nextStage() {
    stage++;
    letterProgress = 0;
    
    if (stage === 1) renderStage1();
    else if (stage === 2) renderStage2();
    else if (stage === 3) renderStage3();
    else if (stage === 4) renderStage4();
    else if (stage === 5) renderStage5();
}

// Start the experience
renderStage0();