let hitOne;
let hitTwo;
let loseSound;
let ballTracker = 0;
let theMax = 0;
let start = false;

async function setup() 
{

    createCanvas(700, 700);
    
    leftX = 0;
    leftY = 0;

    rightX = 670;
    rightY = 0;

    circleX = 250;
    circleY = 250;

    balls = {};

    hitOne = await loadSound('./assets/puck-wall-hit-1.mp3');
    hitTwo = await loadSound('./assets/puck-wall-hit-2.mp3');
    loseSound = await loadSound('./assets/lose.wav');
    theFont = await loadFont('./assets/ZenDots-Regular.ttf');


   conjureBall();
    
}

function keyPressed()
{
    if ((key == 'w' || key == 'W') && leftY > 0)
    {
        leftY -= 50;
    }
    if ((key == 's' || key == 'S') && leftY < 600)
    {
        leftY += 50;
    }

    if (key == 'ArrowUp' && rightY > 0)
    {
        rightY -= 50;
    }
    if (key == 'ArrowDown' && rightY < 600)
    {
        rightY += 50;
    }

    if (key == 'r' || key == 'R')
    {
        ballTracker = 0;
        theMax = 0;
        balls = {};
        conjureBall();
        loseSound.stop();
    }

    if (key == ' ')
    {
        start = true;
    }
}

// I made a nature scene of some trees, a moon, and stars
function draw() 
{
    background(32, 42, 68);
    rect(leftX, leftY, 30, 100);

    rect(rightX, rightY, 30, 100);
    if (start == false)
    {
        fill(255, 255, 255);
        textFont(theFont);
        textAlign(CENTER);
        textSize(70);
        fill(255, 70, 70);
        text("POLLYBALL", 350, 350);
        fill(255, 255, 255);

        textSize(20);
        text("Goal: Keep as many pucks in the rink as possible.", 350, 420);
        textSize(15);
        text("Controls: W/S for left paddle, ^/v for right paddle", 350, 450);
        textSize(28);
        text("Press SPACE to start!", 350, 500);
    }

    let printCount = ballTracker;

    if (start == true)
    {
        let i = 1;
        let gameCount = ballTracker;
        for (let i = 1; i <= ballTracker; i++) {
            balls[i].x += balls[i].dx;
            balls[i].y += balls[i].dy;

            // 1. check ball is exactly at the edge of the paddle
            // 2. check ball is hitting the top or bottom of the paddle
        if (balls[i].dx > 0 && (balls[i].x < rightX && balls[i].x + balls[i].r >= rightX) && (balls[i].y + balls[i].r >= rightY && balls[i].y - balls[i].r <= rightY + 100))
        {
            balls[i].dx *= -1;
            balls[i].music.play();
            conjureBall();
        }
            // same thing but with left paddle
        else if (balls[i].dx < 0 && (balls[i].x > leftX + 30 && balls[i].x - balls[i].r <= leftX + 30) && (balls[i].y + balls[i].r >= leftY && balls[i].y - balls[i].r <= leftY + 100))
        {
            balls[i].dx *= -1;
            balls[i].music.play();
            conjureBall();
        }
        
            // check if da ball is hitting the top or bottom of the canvas
        if (balls[i].y + balls[i].r >= 700 || balls[i].y - balls[i].r <= 0)
        {
            balls[i].dy *= -1;
            if (balls[i].x >= 0 && balls[i].x <= 700)
            {
                balls[i].music.play();
            }
        }
        circle(balls[i].x, balls[i].y, balls[i].r * 2);

        if (balls[i].x + balls[i].r < 0 || balls[i].x - balls[i].r > 700)
        {
            printCount--;
        }
    }
    }


    textSize(15);
    textFont(theFont);
    text("Juggling: " + printCount, 140, 45);
    if (printCount > theMax)
    {
        theMax = printCount;
    }
    text("Max: " + theMax, 460, 45);

    if (printCount == 0)
    {
        lose();
    }
}



function conjureBall()
{
    ballTracker++;
    balls[ballTracker] = {x: floor(random(200, 300)), y: floor(random(200, 300)), r: floor(random(10, 30)),
        dx: floor(random(3, 8)) * random([-1, 1]), dy: floor(random(1, 5)) * random([-1, 1]), music: random([hitOne, hitTwo])};
}

function lose()
{
    if (!loseSound.isPlaying())
    {
            loseSound.play();
    }
    textSize(70);
    textAlign(CENTER);
    fill(255, 70, 70);
    textFont(theFont);
    text("GAME OVER", 350, 350);
    fill(255, 255, 255);
    textSize(20);
    text("Best Score: " + theMax, 350, 420);
    textSize(15);
    text("Press R to restart.", 350, 450);
}