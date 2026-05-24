const paperTexture = new Image();
paperTexture.src = "assets/textures/paper1.jpg";

const grainTexture = new Image();
grainTexture.src = "assets/textures/grain.png";

const scratchesTexture = new Image();
scratchesTexture.src = "assets/textures/pic3.png";

const canvas = document.getElementById("letterCanvas");
const ctx = canvas.getContext("2d");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

const textarea = document.getElementById("userText");

const inkColors = [
    "#5a1e1e",
    "#6b1f1f",
    "#7a2b2b",
    "#4b1616"
];

function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}

function randomInk() {
    return inkColors[
        Math.floor(Math.random() * inkColors.length)
    ];
}

function drawPaperBackground() {

    ctx.fillStyle = "#d4cab0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // paper texture
    ctx.globalAlpha = 0.45;

    ctx.drawImage(
        paperTexture,
        0,
        0,
        canvas.width,
        canvas.height
    );

    // grain overlay
    ctx.globalAlpha = 0.12;

    ctx.drawImage(
        grainTexture,
        0,
        0,
        canvas.width,
        canvas.height
    );

    // scratches
    ctx.globalAlpha = 0.07;

    ctx.drawImage(
        scratchesTexture,
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.globalAlpha = 1;

    // edge darkening
    const gradient =
        ctx.createRadialGradient(
            canvas.width / 2,
            canvas.height / 2,
            300,
            canvas.width / 2,
            canvas.height / 2,
            1000
        );

    gradient.addColorStop(0, "rgba(0,0,0,0)");
    gradient.addColorStop(1, "rgba(0,0,0,0.28)");

    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

function drawFoldMarks() {

    ctx.strokeStyle =
        "rgba(0,0,0,0.08)";

    ctx.lineWidth = 3;

    // vertical fold
    ctx.beginPath();

    ctx.moveTo(
        canvas.width / 2,
        0
    );

    ctx.lineTo(
        canvas.width / 2,
        canvas.height
    );

    ctx.stroke();

    // horizontal fold
    ctx.beginPath();

    ctx.moveTo(
        0,
        canvas.height / 3
    );

    ctx.lineTo(
        canvas.width,
        canvas.height / 3
    );

    ctx.stroke();
}

const handwritingFonts = [
    "Caveat",
    "Reenie",
    "Shadows",
    "Homemade"
];

function randomFont() {

    return handwritingFonts[
        Math.floor(
            Math.random() * handwritingFonts.length
        )
    ];
}

function drawText(text) {

    const lines = text.split("\n");

    let startX = 120;
    let startY = 200;

    const baseSize = 52;

    lines.forEach(line => {

        let x = startX + randomBetween(-12, 12);

        const lineSlope =
            randomBetween(-1.5, 2);

        for (let char of line) {

            ctx.save();

            const offsetX =
                randomBetween(-2, 2);

            const offsetY =
                randomBetween(-4, 4);

            const rotation =
                randomBetween(-0.08, 0.08);

            const size =
                baseSize + randomBetween(-4, 4);
                let finalSize = size;

            if (Math.random() < 0.06) {
                finalSize += randomBetween(8, 18);
            }

            const chosenFont =
                randomFont();

            ctx.translate(
                x + offsetX,
                startY + offsetY
            );

            ctx.rotate(rotation);

            ctx.font =
                `${finalSize}px "${chosenFont}"`;

            ctx.fillStyle = randomInk();

            ctx.globalAlpha =
                randomBetween(0.78, 1);

            ctx.shadowColor = randomInk();
            ctx.shadowBlur = randomBetween(0, 1.5);
            ctx.fillText(char, 0, 0);

            // ink bleed
            ctx.globalAlpha = 0.06;

            ctx.fillText(
                char,
                randomBetween(0, 1.2),
                randomBetween(0, 1.2)
            );

            ctx.restore();

            if (
                Math.random() < 0.015 &&
                char !== " "
            ) {

                ctx.beginPath();

                ctx.strokeStyle =
                    randomInk();

                ctx.lineWidth =
                    randomBetween(1, 3);

                ctx.moveTo(
                    x - 5,
                    startY - 10
                );

                ctx.lineTo(
                    x + 20,
                    startY - 18
                );

                ctx.stroke();
            }

            x +=
                size * 0.52 +
                randomBetween(-3, 5);
        }

        startY += 80 + lineSlope;
    });
}

function generateLetter() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPaperBackground();
    drawFoldMarks();

    drawText(textarea.value);
    drawInkSmears();
    drawScannerNoise();
}

generateBtn.addEventListener("click", generateLetter);

downloadBtn.addEventListener("click", () => {

    const link = document.createElement("a");

    link.download = "clancy-letter.png";

    link.href = canvas.toDataURL();

    link.click();
});

function drawScannerNoise() {

    for (let i = 0; i < 3000; i++) {

        const x =
            Math.random() * canvas.width;

        const y =
            Math.random() * canvas.height;

        const alpha =
            Math.random() * 0.04;

        ctx.fillStyle =
            `rgba(0,0,0,${alpha})`;

        ctx.fillRect(x, y, 1, 1);
    }

    // horizontal scan lines
    for (let y = 0; y < canvas.height; y += 4) {

        ctx.fillStyle =
            "rgba(0,0,0,0.015)";

        ctx.fillRect(
            0,
            y,
            canvas.width,
            1
        );
    }
}

function drawInkSmears() {

    for (let i = 0; i < 8; i++) {

        ctx.beginPath();

        const x =
            randomBetween(
                100,
                canvas.width - 100
            );

        const y =
            randomBetween(
                100,
                canvas.height - 100
            );

        ctx.fillStyle =
            "rgba(90,20,20,0.05)";

        ctx.ellipse(
            x,
            y,
            randomBetween(20, 80),
            randomBetween(5, 20),
            randomBetween(0, Math.PI),
            0,
            Math.PI * 2
        );

        ctx.fill();
    }
}

generateLetter();