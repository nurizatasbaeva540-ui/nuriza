
const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");

const colors = [
    "red", "blue", "lime",
    "yellow", "cyan", "magenta",
    "orange", "pink", "white"
];

let points = [];
let current = 0;
let text = "I LOVE  YOU BAINUR ❤️";
let shownText = "";

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    start();
}

function getPoints() {
    points = [];

    for (let i = 0; i < 700; i++) {
        let angle = i * Math.PI * 2 / 400;

        let x = 16 * Math.pow(Math.sin(angle), 3);

        let y = 13 * Math.cos(angle)
            - 5 * Math.cos(2 * angle)
            - 2 * Math.cos(3 * angle)
            - Math.cos(4 * angle);

        points.push({ x, y });
    }

    // Жүрөк солдон оңго карай тартылат
    points.sort((a, b) => a.x - b.x);
}

function start() {
    current = 0;
    shownText = "";
    getPoints();

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawNextLine();
}

function drawNextLine() {
    if (current >= points.length) {
        setTimeout(showText, 1200);
        return;
    }

    let cx = canvas.width / 2;
    let cy = canvas.height / 2;
    let scale = Math.min(canvas.width, canvas.height) / 35;

    let p = points[current];

    let x = cx + p.x * scale;
    let y = cy - p.y * scale;

    let color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    // Бир сызык тартуу
    ctx.beginPath();
    ctx.moveTo(cx, cy + scale * 2);
    ctx.lineTo(x, y);

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 12;
    ctx.shadowColor = color;
    ctx.stroke();

    // Жаркыраган жылдызча
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;

    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.lineTo(5, 0);
        ctx.stroke();
        ctx.rotate(Math.PI / 4);
    }

    ctx.restore();

    current++;

    // Ар бир сызыктан кийин 150 миллисекунд күтүү
    setTimeout(drawNextLine, 15);
}

// Жазуу тамга-тамга болуп чыгат
function showText() {
    let index = 0;

    function nextLetter() {
        if (index >= text.length) return;

        shownText += text[index];
        index++;

        drawText();

        // Ар бир тамгадан кийин 350 миллисекунд күтүү
        setTimeout(nextLetter, 15);
    }

    nextLetter();
}


function drawText() {
    let cx = canvas.width / 2;
    let cy = canvas.height / 2;


    // Жүрөктүн ортосун тазалабай, жазууну үстүнө чыгаруу
    ctx.save();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 25px Arial";
    ctx.fillStyle = "black";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "hotpink";

    ctx.fillText(shownText, cx, cy);

    ctx.restore();
}
  


window.addEventListener("resize", resize);

resize();
