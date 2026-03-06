// set up canvas
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);

// Cargar imagen
const ballImg = new Image();
ballImg.src = "cat.png";

// function to generate random number
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// function to generate random RGB color value (ya no se verá, pero puedes dejarlo)
function randomRGB() {
  return `rgb(${random(0, 255)},${random(0, 255)},${random(0, 255)})`;
}

class Ball {
  constructor(x, y, velX, velY, color, size) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
    this.color = color;
    this.size = size; // será el "radio" para calcular el tamaño de la imagen
  }
  draw() {
    ctx.drawImage(
      ballImg,
      this.x - this.size,      // x izquierda (centrar)
      this.y - this.size,      // y arriba (centrar)
      this.size * 2,           // ancho
      this.size * 2            // alto
    );
  }

  update() {
    if (this.x + this.size >= width) {
      this.velX = -Math.abs(this.velX);
    }
    if (this.x - this.size <= 0) {
      this.velX = Math.abs(this.velX);
    }
    if (this.y + this.size >= height) {
      this.velY = -Math.abs(this.velY);
    }
    if (this.y - this.size <= 0) {
      this.velY = Math.abs(this.velY);
    }

    this.x += this.velX;
    this.y += this.velY;
  }

  collisionDetect() {
    for (const ball of balls) {
      if (this !== ball) {
        const dx = this.x - ball.x;
        const dy = this.y - ball.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.size + ball.size) {
          ball.color = this.color = randomRGB();
        }
      }
    }
  }
}

const balls = [];

while (balls.length < 25) {
  const size = random(20, 20);

  const ball = new Ball(
    random(size, width - size),
    random(size, height - size),

    // ✅ velocidades bien (la tuya tenía min/max al revés)
    random(3, 7),
    random(3, 7),

    randomRGB(),
    size
  );

  balls.push(ball);
}
function loop() {
  ctx.fillStyle = "rgba(144, 64, 121, 0.25)";
  ctx.fillRect(0, 0, width, height);

  for (const ball of balls) {
    ball.draw();
    ball.update();
    ball.collisionDetect();
  }

  requestAnimationFrame(loop);
}

ballImg.onload = loop;