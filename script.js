const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');

let isDrawing = false;
let lastX = 0;
let lastY = 0;

// Load image onto canvas
const image = new Image();
image.src = 'https://gcdnb.pbrd.co/images/Sbo3xoe1mK9u.jpg'; // Replace with your image URL
image.onload = () => {
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
};

// Start drawing on mousedown
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
});

// Stop drawing on mouseup
canvas.addEventListener('mouseup', () => {
    isDrawing = false;
});

// Draw lines on mousemove
canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;
    
    ctx.strokeStyle = 'red'; // Line color
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 5; // Line width

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    [lastX, lastY] = [e.offsetX, e.offsetY];
});

// Clear the canvas (Optional)
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
}

