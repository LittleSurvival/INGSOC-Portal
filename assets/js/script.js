document.addEventListener('DOMContentLoaded', () => {
    //canvas background for showcase page
    const canvas = document.getElementById('background-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        function drawCity() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const w = canvas.width, h = canvas.height;

            const sky = ctx.createLinearGradient(0, 0, 0, h);
            sky.addColorStop(0, '#000000');
            sky.addColorStop(0.7, '#330000'); // dark red tone
            sky.addColorStop(1, '#660000');   // deep red base
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            for (let i = 0; i < 100; i++) {
                ctx.beginPath();
                ctx.arc(Math.random() * w, Math.random() * h * 0.7, Math.random() * 1.5, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = '#cc0000';
            ctx.fillRect(0, 0, w, h * 0.55);

            ctx.fillStyle = '#000000';
            ctx.fillRect(0, h * 0.55, w, h * 0.45);

            const blocks = [
                { x: w * 0.0, width: w * 0.15, height: h * 0.25 },
                { x: w * 0.12, width: w * 0.18, height: h * 0.3 },
                { x: w * 0.28, width: w * 0.12, height: h * 0.18 },
                { x: w * 0.42, width: w * 0.15, height: h * 0.28 },
                { x: w * 0.6, width: w * 0.20, height: h * 0.35 },
                { x: w * 0.82, width: w * 0.18, height: h * 0.25 }
            ];
            for (const b of blocks) {
                const y = h - b.height;
                ctx.fillRect(b.x, y, b.width, b.height);
            }

            // ministries
            function drawTriangle(cx, baseWidth, height) {
                ctx.beginPath();
                ctx.moveTo(cx - baseWidth / 2, h * 0.55);
                ctx.lineTo(cx + baseWidth / 2, h * 0.55);
                ctx.lineTo(cx, h * 0.55 - height);
                ctx.closePath();
                ctx.fillStyle = '#ffffff';
                ctx.fill();
            }
            drawTriangle(w * 0.3, w * 0.12, h * 0.25);
            drawTriangle(w * 0.6, w * 0.14, h * 0.30);
            drawTriangle(w * 0.85, w * 0.10, h * 0.20);

            // smoke plumes
            function drawSmoke(x, y, scale) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                for (let i = 0; i < 10; i++) {
                    const offsetX = (Math.sin(i * 0.8) * 20) * scale;
                    const offsetY = -i * 20 * scale;
                    ctx.lineTo(x + offsetX, y + offsetY);
                }
                ctx.lineTo(x + 40 * scale, y - 200 * scale);
                ctx.closePath();
                ctx.fillStyle = 'rgba(255,255,255,0.8)';
                ctx.fill();
            }
            drawSmoke(w * 0.28, h * 0.55 - 20, 0.5);
            drawSmoke(w * 0.6, h * 0.55 - 40, 0.8);
            drawSmoke(w * 0.85, h * 0.55 - 10, 0.4);

            // airships
            function drawAirship(x, y, size) {
                ctx.save();
                ctx.translate(x, y);
                ctx.scale(size, size);
                ctx.fillStyle = '#000';
                ctx.beginPath();
                ctx.ellipse(0, 0, 80, 25, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(-70, -10);
                ctx.lineTo(-85, 0);
                ctx.lineTo(-70, 10);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }
            drawAirship(w * 0.25, h * 0.25, 0.8);
            drawAirship(w * 0.7, h * 0.2, 1.0);
            drawAirship(w * 0.9, h * 0.3, 0.5);

            // red window lights
            ctx.fillStyle = '#aa0000';
            for (const b of blocks) {
                const cols = Math.floor(b.width / 20);
                const rows = Math.floor(b.height / 30);
                for (let i = 0; i < cols; i++) {
                    for (let j = 0; j < rows; j++) {
                        if (Math.random() < 0.25) {
                            const wx = b.x + i * 20 + 5;
                            const wy = h - b.height + j * 25 + 5;
                            ctx.fillRect(wx, wy, 8, 10);
                        }
                    }
                }
            }
        }
        drawCity();
        window.addEventListener('resize', drawCity);
    }

    // table styler controls
    const stylerTable = document.getElementById('styler-table');
    if (stylerTable) {
        const originalTableWidth = stylerTable.style.width;
        const originalBorderCollapse = stylerTable.style.borderCollapse;
        const originalBorderSpacing = stylerTable.style.borderSpacing;
        const originalTdBgColor = stylerTable.querySelector('tbody td')?.style.backgroundColor || '';

        let currentBgColorIndex = 0;
        const bgColors = ['#1a1a1a', '#330000', '#003300', '#000033']; // Black, Dark Red, Dark Green, Dark Blue

        document.getElementById('width-200')?.addEventListener('click', () => {
            stylerTable.style.width = '200px';
        });

        document.getElementById('width-500')?.addEventListener('click', () => {
            stylerTable.style.width = '500px';
        });

        document.getElementById('border-1')?.addEventListener('click', () => {
            stylerTable.style.borderCollapse = 'collapse';
            stylerTable.style.borderSpacing = '0';
            stylerTable.querySelectorAll('th, td').forEach(cell => {
                cell.style.borderWidth = '1px';
            });
        });

        document.getElementById('border-10')?.addEventListener('click', () => {
            stylerTable.style.borderCollapse = 'separate';
            stylerTable.style.borderSpacing = '10px';
            stylerTable.querySelectorAll('th, td').forEach(cell => {
                cell.style.borderWidth = '2px';
            });
        });

        document.getElementById('border-20')?.addEventListener('click', () => {
            stylerTable.style.borderCollapse = 'separate';
            stylerTable.style.borderSpacing = '20px';
            stylerTable.querySelectorAll('th, td').forEach(cell => {
                cell.style.borderWidth = '3px';
            });
        });

        document.getElementById('bg-color-cycle')?.addEventListener('click', () => {
            currentBgColorIndex = (currentBgColorIndex + 1) % bgColors.length;
            stylerTable.querySelectorAll('tbody td').forEach(td => {
                td.style.backgroundColor = bgColors[currentBgColorIndex];
            });
        });

        document.getElementById('reset-style')?.addEventListener('click', () => {
            stylerTable.style.width = originalTableWidth;
            stylerTable.style.borderCollapse = originalBorderCollapse;
            stylerTable.style.borderSpacing = originalBorderSpacing;
            stylerTable.querySelectorAll('th, td').forEach(cell => {
                cell.style.borderWidth = '';
            });
            stylerTable.querySelectorAll('tbody td').forEach(td => {
                td.style.backgroundColor = originalTdBgColor;
            });
            currentBgColorIndex = 0;
        });
    }

    // jumpscare sound
    const scareSound = document.getElementById('scare-sound');
    const jumpscareDiv = document.getElementById('jumpscare');

    function triggerJumpScare() {
        if (jumpscareDiv && scareSound) {
            jumpscareDiv.style.display = 'flex';
            scareSound.play();
            document.body.classList.add('glitch');

            setTimeout(() => {
                jumpscareDiv.style.display = 'none';
                document.body.classList.remove('glitch');
            }, 500);
        }
    }
    
    // trigger jumpscare every 30-90 seconds
    setTimeout(triggerJumpScare, 20000 + Math.random() * 30000);

    // button event listeners
    // Disrupt Data Stream
    document.getElementById('disrupt-btn')?.addEventListener('click', () => {
        const table = document.getElementById('styler-table');
        if (table) {
            table.classList.add('glitch');
            setTimeout(() => table.classList.remove('glitch'), 300);
        }
    });

    // toggle redaction on click
    document.getElementById('redact-btn')?.addEventListener('click', () => {
        const cells = document.querySelectorAll('#styler-table tbody td:nth-child(1), #styler-table tbody td:nth-child(2)');
        cells.forEach(cell => {
            cell.classList.toggle('redacted');
        });
    });

    // export records on click
    document.getElementById('export-btn')?.addEventListener('click', (event) => {
        const button = event.target;
        button.textContent = "Exporting records...";
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = "TRANSMISSION BLOCKED";
            button.style.backgroundColor = "var(--color-crimson)";
        }, 1000);

        setTimeout(() => {
            button.textContent = "Export Records";
            button.disabled = false;
            button.style.backgroundColor = "";
        }, 3000);
    });

    // report deviation on click
    document.getElementById('report-btn')?.addEventListener('click', () => {
        if (jumpscareDiv && scareSound) {
            jumpscareDiv.style.display = 'flex';
            scareSound.play();
            document.body.style.filter = 'invert(100%)';

            setTimeout(() => {
                jumpscareDiv.style.display = 'none';
                document.body.style.filter = '';
                alert('Your deviation has been noted. Remain where you are. Await instruction.');
            }, 700);
        }
    });

    // toggle polaroid image on click
    const polaroidImg = document.getElementById('polaroid-img');
    if (polaroidImg) {
        const polaroidContent = [
            { src: 'assets/show1.jpg', file: 'File: 734-C' },
            { src: 'assets/show2.jpg', file: 'File: 849-A' },
            { src: 'assets/show3.jpg', file: 'File: 621-B' },
            { src: 'assets/show4.jpg', file: 'File: 999-X' },
            { src: 'assets/show5.jpg', file: 'File: 555-Z' },
        ];
        let currentIndex = 0;
        const imageCounter = document.getElementById('image-counter');

        const updateImage = () => {
            polaroidImg.classList.add('glitch');
            setTimeout(() => {
                polaroidImg.src = polaroidContent[currentIndex].src;
                imageCounter.textContent = polaroidContent[currentIndex].file;
                polaroidImg.classList.remove('glitch');
            }, 150);
        };

        document.getElementById('prev-btn')?.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + polaroidContent.length) % polaroidContent.length;
            updateImage();
        });

        document.getElementById('next-btn')?.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % polaroidContent.length;
            updateImage();
        });
    }

    // scrolling slogans
    const slogans = [
        "WAR IS PEACE.",
        "FREEDOM IS SLAVERY.",
        "IGNORANCE IS STRENGTH.",
        "BIG BROTHER IS WATCHING YOU.",
        "OBEDIENCE IS FREEDOM.",
        "2 + 2 = 5.",
        "LONG LIVE BIG BROTHER."
    ];

    function createSlogan() {
        const el = document.createElement("div");
        el.className = "slogan";
        el.textContent = slogans[Math.floor(Math.random() * slogans.length)];

        const minY = 20;
        const maxY = 85;
        el.style.top = (minY + Math.random() * (maxY - minY)) + "vh";

        const duration = 6 + Math.random() * 8;
        el.style.animationDuration = duration + "s";

        document.body.appendChild(el);

        const checkPosition = () => {
            const rect = el.getBoundingClientRect();
            if (rect.left > window.innerWidth) {
                el.remove();
                cancelAnimationFrame(check);
            } else {
                check = requestAnimationFrame(checkPosition);
            }
        };
        let check = requestAnimationFrame(checkPosition);
    }
    setInterval(() => createSlogan(), 1500 + Math.random() * 1200);
});
