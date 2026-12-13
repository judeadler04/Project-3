// Sound declarations

//adding extra comment to give github something to retry for deployment
let hitOne;
let hitTwo;
let loseSound;

// variable to track how many balls are in the canvas
let ballTracker = 0;

// variable to track the record for max amount of balls in the canvas
let theMax = 0;

// booleans to trigger different menus based on true/false from certain keys
let start = false;
let artist = false;

async function setup() 
{

    // sets initial canvas size and positions
    createCanvas(700, 700);
    
    leftX = 0;
    leftY = 0;

    rightX = 670;
    rightY = 0;

    circleX = 250;
    circleY = 250;

    // empty array of balls later to be filled when a ball(manually spawned at first) hits a paddle
    balls = {};

    // sound assigments from the assets folder, and font
    hitOne = await loadSound('./assets/puck-wall-hit-1.mp3');
    hitTwo = await loadSound('./assets/puck-wall-hit-2.mp3');
    loseSound = await loadSound('./assets/lose.wav');
    theFont = await loadFont('./assets/ZenDots-Regular.ttf');

    // manually spawns the first ball to give the user the ability to spawn more balls
   conjureBall();
    
}

function keyPressed()
{
    // Standard WS and Up/Down arrow keys to control the paddles
    if ((key == 'w' || key == 'W') && leftY > 0)
    {
        leftY -= 70;
    }
    if ((key == 's' || key == 'S') && leftY < 600)
    {
        leftY += 70;
    }

    if (key == 'ArrowUp' && rightY > 0)
    {
        rightY -= 70;
    }
    if (key == 'ArrowDown' && rightY < 600)
    {
        rightY += 70;
    }

    // Press R to restart the game, resets all needed variables
    if (key == 'r' || key == 'R')
    {
        ballTracker = 0;
        theMax = 0;
        balls = {};
        conjureBall();
        loseSound.stop();
    }

    // press space to start the game, controls the space boolean
    if (key == ' ')
    {
        start = true;
    }

    // same idea as the space bar, but with the artist statement
    if (key == 'p' || key == 'P')
    {
        artist = true;
    }
}

function draw() 
{
    // sets the navy blue background
    background(32, 42, 68);

    // draws the paddles
    rect(leftX, leftY, 30, 100);
    rect(rightX, rightY, 30, 100);

    // Draws starting menu when the user hasn't started the game yet or requested the artist statment
    if (start == false && artist == false)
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
        textSize(10);
        text("Press P to see the artist statement.", 350, 550);
    }

    // Draws the artist statment when the user pressed P, and the game hasn't started yet
    if (artist == true && start == false)
    {
        fill(255, 255, 255);
        textFont(theFont);
        textAlign(CENTER);
        textSize(15);
        text(`This is a game I created called POLYBALL. I wanted to create something that allowed me to create a game that is as fun and addicting as I could produce with the limited coding knowledge I have, and only consult p5.js references for new limited new information. I decided to make a game that uses the same physics movement as I’ve used before in other projects I’ve done, with a standard DX and DY, but needed to give it a purpose. I always thought how whenever objects bounce off the canvas walls of the game, it was so satisfying, and it wasn’t hard to code. I thought about that, and thought, what if the goal of the game was to maintain that? Maintaining the ball bouncing in the canvas? From there, POLYBALL was born. It became a team based game, loosely inspired by Pong, but all about keeping as many pucks in the canvas as you could. I utilized extensive for loops, different functions, conditionals, sounds, custom fonts, and more - to create an addicting low-poly game. I went for a retro style because I felt like that fit the arcade trope the best, and picked the color scheme based on that. I’m super proud of what I made, and I really hope you enjoy it.`, 75, 150, 550, 450);
        textSize(20);
        fill(255, 70, 70);
        text("Press SPACE to start!", 350, 600);
        fill(255, 255, 255);
    }

    let printCount = ballTracker;

    // Start the game when the user presses space, and the artist statement isn't requested
    if (start == true)
    {
        for (let i = 1; i <= ballTracker; i++) 
            {
            //add to the x and y values by either -1 or 1
            balls[i].x += balls[i].dx;
            balls[i].y += balls[i].dy;

        // Why I did each conditional:
            // Basically, you need to know the exact moment the ball is hitting the paddle. It was hard because the paddle's location and ball's location 
            // is always being updated and varies. We know however that the edge of the ball will always be x or y + the radius, and the edge of the paddle
            // will be different on each side. Like how the edge of the left paddle will be x + the width, vs the right paddle, which will be just x. 
            // It was hard to figure out but thats why there are so many conditionals, because you have to account for all sides of the paddle, and 
            // when the ball is considered "lost"

            // balls[i].dx > 0 ensures that the ball is moving towards the right paddle, and ensures that in that exact frame when 
            // the ball touches the paddle, that its dx gets multiplied. if you don't include this, it gets all weird with bouncing back
            // ad fourth between like two very small locations. It like destoryed my github page

            // balls[i].x < rightX && balls[i].x + balls[i].r >= rightX just makes sure the side of the ball is exactly hitting the paddle AND
            // the ball is still in play. If it was passed rightX, then it's considered lost

            // balls[i].y + balls[i].r >= rightY && balls[i].y - balls[i].r <= rightY + 100 convers the bottom and the top of the paddle
        if (balls[i].dx > 0 && (balls[i].x < rightX && balls[i].x + balls[i].r >= rightX) && (balls[i].y + balls[i].r >= rightY && balls[i].y - balls[i].r <= rightY + 100))
        {

            // change direction, play puck sound, add new ball
            balls[i].dx *= -1;
            balls[i].music.play();
            conjureBall();
        }
            // exact same ideas as above, but for the left paddle
        else if (balls[i].dx < 0 && (balls[i].x > leftX + 30 && balls[i].x - balls[i].r <= leftX + 30) && (balls[i].y + balls[i].r >= leftY && balls[i].y - balls[i].r <= leftY + 100))
        {
            // same process
            balls[i].dx *= -1;
            balls[i].music.play();
            conjureBall();
        }
        
            // check if da ball is hitting the top or bottom of the canvas
        if (balls[i].y + balls[i].r >= 700 || balls[i].y - balls[i].r <= 0)
        {
            // if so, change direction, play music(if visible and in canvas)
            balls[i].dy *= -1;
            if (balls[i].x >= 0 && balls[i].x <= 700)
            {
                balls[i].music.play();
            }
        }
        // draw the awesome ball
        circle(balls[i].x, balls[i].y, balls[i].r * 2);

        // updates the amount variable tracking the number regarding the total balls in frame
        if (balls[i].x + balls[i].r < 0 || balls[i].x - balls[i].r > 700)
        {
            printCount--;
        }
    }
    }

    // prints the current amount of balls in frame and the record set
    textSize(15);
    textFont(theFont);
    text("Juggling: " + printCount, 140, 45);
    if (printCount > theMax)
    {
        theMax = printCount;
    }
    text("Max: " + theMax, 460, 45);

    // if all balls are out of frame, printCount = 0, then call the lose function
    if (printCount == 0)
    {
        lose();
    }
}


// adds to the balls aray, and creates a new ball object that has a variety of randomized information to
// keep the game different each time
function conjureBall()
{
    ballTracker++;
    balls[ballTracker] = {x: floor(random(200, 300)), y: floor(random(200, 300)), r: floor(random(15, 40)),
        dx: floor(random(3, 8)) * random([-1, 1]), dy: floor(random(1, 5)) * random([-1, 1]), music: random([hitOne, hitTwo])};
}       // p5.js references showed me how to pick between a random set of options ^

function lose()
{
    // play the lose sound
    if (!loseSound.isPlaying())
    {
            loseSound.play();
    }

    // draw the lose screen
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