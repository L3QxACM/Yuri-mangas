// Manga data
const mangaData = {
    citrus: {
        title: 'Citrus',
        author: 'Saburouta',
        status: 'Completed (10 volumes)',
        description: 'A romantic story about Yuzu, a pure gyaru girl who falls in love with Mei, a perfect student and her stepsister. Their unexpected romance unfolds in this hilarious and touching series.',
        rating: '⭐⭐⭐⭐⭐',
        image: 'https://via.placeholder.com/200x300?text=Citrus'
    },
    'villainess': {
        title: 'I\'m in Love with the Villainess',
        author: 'Inori',
        status: 'Ongoing',
        description: ' Rei, a normal girl, wakes up in the body of the game\'s villainess and falls in love with the heroine Claire. A hilarious and heartwarming story about accepting who you really are and finding love in unexpected places.',
        rating: '⭐⭐⭐⭐⭐',
        image: 'https://via.placeholder.com/200x300?text=Im+in+Love+with+Villainess'
    },
    'whispered-words': {
        title: 'Whispered Words',
        author: 'Takashi Ikeda',
        status: 'Completed (2 volumes)',
        description: 'A short but impactful manga about childhood friends Sumire and Ushio, exploring the tender moments between them and how their relationship evolves.',
        rating: '⭐⭐⭐⭐',
        image: 'https://via.placeholder.com/200x300?text=Whispered+Words'
    },
    'bloom-into-you': {
        title: 'Bloom into You',
        author: 'Nakatani Nio',
        status: 'Completed (6 volumes)',
        description: 'A beautiful story about Yuu and Touko as they navigate their first love while being involved in school plays. Perfect blend of romance, friendship, and personal growth.',
        rating: '⭐⭐⭐⭐⭐',
        image: 'https://via.placeholder.com/200x300?text=Bloom+into+You'
    },
    'bully-villainess': {
        title: 'Please Bully Me Miss Villainess',
        author: 'Akane & Marui Maru',
        status: 'Ongoing',
        description: 'A comedic yuri story about a timid villainness who is constantly bullied by the heroine. Their interactions lead to unexpected romantic moments and hilarious misunderstandings.',
        rating: '⭐⭐⭐⭐⭐',
        image: 'https://via.placeholder.com/200x300?text=Please+Bully+Me'
    },
    'lycoris-recoil': {
        title: 'Lycoris Recoil',
        author: 'Taka ePO',
        status: 'Completed (1 season)',
        description: 'An action-packed series following Chisato and Takina, two girls working for a special agency. High-octane fights, sweet moments, and yuri undertones.',
        rating: '⭐⭐⭐⭐',
        image: 'https://via.placeholder.com/200x300?text=Lycoris+Recoil'
    }
};

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    buildPage();
});

function buildPage() {
    // Create main HTML structure
    document.body.innerHTML = `
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: 'Arial', sans-serif;
                background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
                min-height: 100vh;
                padding: 20px;
            }

            .container {
                max-width: 900px;
                margin: 0 auto;
                background: white;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                overflow: hidden;
            }

            .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 40px 20px;
                text-align: center;
            }

            .header h1 {
                font-size: 2.5em;
                margin-bottom: 10px;
            }

            .header p {
                font-size: 1.1em;
                opacity: 0.9;
            }

            .content {
                padding: 40px;
            }

            .buttons-section {
                margin-bottom: 40px;
            }

            .buttons-section h2 {
                margin-bottom: 20px;
                color: #333;
            }

            .button-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
            }

            .manga-btn {
                padding: 15px 20px;
                border: 2px solid #667eea;
                background: white;
                color: #667eea;
                border-radius: 8px;
                cursor: pointer;
                font-size: 1em;
                font-weight: bold;
                transition: all 0.3s ease;
            }

            .manga-btn:hover {
                background: #667eea;
                color: white;
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
            }

            .manga-btn.active {
                background: #667eea;
                color: white;
            }

            .info-section {
                background: #f8f9fa;
                border-radius: 10px;
                padding: 30px;
                min-height: 300px;
                border-left: 5px solid #667eea;
                display: flex;
                gap: 30px;
            }

            .manga-cover {
                flex-shrink: 0;
            }

            .manga-cover img {
                width: 180px;
                height: 270px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                object-fit: cover;
            }

            .manga-details {
                flex: 1;
            }

            .info-section h3 {
                color: #667eea;
                font-size: 1.8em;
                margin-bottom: 15px;
            }

            .info-section.hidden {
                display: none;
            }

            .info-item {
                margin-bottom: 15px;
                line-height: 1.6;
            }

            .info-item strong {
                color: #667eea;
                display: block;
                margin-bottom: 5px;
            }

            .info-item p {
                color: #555;
                margin-left: 10px;
            }

            .no-selection {
                text-align: center;
                color: #999;
                padding: 40px 20px;
            }

            .no-selection p {
                font-size: 1.1em;
            }
        </style>

        <div class="container">
            <div class="header">
                <h1>💜 My Favorite Yuri Manga 💜</h1>
                <p>Click on a manga title to learn more!</p>
            </div>

            <div class="content">
                <div class="buttons-section">
                    <h2>Manga Collection</h2>
                    <div class="button-grid" id="button-grid">
                    </div>
                </div>

                <div id="info-container"></div>
                <div class="no-selection" id="no-selection">
                    <p>👆 Select a manga above to see more information!</p>
                </div>
            </div>
        </div>
    `;

    // Generate buttons
    const buttonGrid = document.getElementById('button-grid');
    const mangaKeys = Object.keys(mangaData);
    mangaKeys.forEach(key => {
        const btn = document.createElement('button');
        btn.className = 'manga-btn';
        btn.textContent = mangaData[key].title;
        btn.onclick = () => showInfo(key);
        buttonGrid.appendChild(btn);
    });

    // Generate info sections
    const infoContainer = document.getElementById('info-container');
    mangaKeys.forEach(key => {
        const manga = mangaData[key];
        const section = document.createElement('div');
        section.id = key;
        section.className = 'info-section hidden';
        section.innerHTML = `
            <div class="manga-cover">
                <img src="${manga.image}" alt="${manga.title}">
            </div>
            <div class="manga-details">
                <h3>${manga.title}</h3>
                <div class="info-item">
                    <strong>Author:</strong>
                    <p>${manga.author}</p>
                </div>
                <div class="info-item">
                    <strong>Status:</strong>
                    <p>${manga.status}</p>
                </div>
                <div class="info-item">
                    <strong>Description:</strong>
                    <p>${manga.description}</p>
                </div>
                <div class="info-item">
                    <strong>Rating:</strong>
                    <p>${manga.rating}</p>
                </div>
            </div>
        `;
        infoContainer.appendChild(section);
    });
}

function showInfo(mangaId) {
    // Hide all info sections
    const sections = document.querySelectorAll('.info-section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    // Hide the "select a manga" message
    const noSelection = document.getElementById('no-selection');
    noSelection.style.display = 'none';

    // Show the selected section
    const selectedSection = document.getElementById(mangaId);
    if (selectedSection) {
        selectedSection.classList.remove('hidden');
    }

    // Update button active state
    const buttons = document.querySelectorAll('.manga-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    event.target.classList.add('active');
}
