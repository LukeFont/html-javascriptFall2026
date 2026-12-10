var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000/60
var timer = setInterval(main, fps)
var funcTimer = setInterval(calculateTimer, 1000);
var seconds = 0;

function calculateTimer(){
    if(states == "game"){
        seconds += 1;
        console.log(seconds)
    }
}

// Switch scenes function
function switchScenes(nameOfScene){
        states = nameOfScene;
}

//enemies defeated counter
var kills = 0;

var states = ["title", "game", "gameover"];
var states = "title";

//enemy spawn cooldown timer
var spawnCooldown = 0;

//bullet firing cooldown timer
var bulletCooldown = 0;

//missle firing cooldown timer
var missleCooldown = 0;

//player object with properties for position, size, angle, and health
var player = {
    img: document.getElementById("ship"),
    x: c.width/2,
    y: c.height/2,
    w: 50,
    h: 50,
    angle: 0,
    health: 100,
};

//create enemy object with properties for position, size, health, shield randomization, and shield health if shield is present
var enemy = {
    x: 0,
    y: 0,
    w: 50,
    h: 50,
    health: 100, //ship main health
    shield: Math.random() < 0.3, // 30% chance of having a shield
    shieldHealth: 0, //shield health if no shield is present
};

//simulates space friction and acceleration
var acceleration = 1;
var friction = 0.9;



//create enemies array
var enemies = [];

//array for bullets
var bullets = [];

//array for missles
var missles = [];






//game loop
function main(){
    //clear canvas
    ctx.clearRect(0, 0, c.width, c.height);

    //background image
    ctx.drawImage(document.getElementById('space'), 0, 0, c.width, c.height);

    

    //state switcher
    switch(states){
        case "title":
            //title screen code goes here

            //draw title text
            ctx.fillStyle = "white";
            ctx.font = "50px Arial";
            ctx.textAlign = "center";
            ctx.fillText("Placeholder Name", c.width/2, c.height/2 - 100);

            //draw instructions text
            ctx.font = "30px Arial";
            ctx.fillText("Click to Start", c.width/2, c.height/2);

            //control instructions
            ctx.font = "20px Arial";
            ctx.fillText("Click to fire bullets", c.width/2, c.height/2 + 100);
            ctx.fillText("Press F to fire missiles", c.width/2, c.height/2 + 120);
            ctx.fillText("Spacebar to use thrusters", c.width/2, c.height/2 + 140);
            ctx.fillText("Mouse to Aim", c.width/2, c.height/2 + 160);

            ctx.fillText("TIP: Enemies with shields block missiles", c.width/2, c.height/2 + 200);

            //click to start game
            c.addEventListener(`click`, function(){
                seconds = 0;
                switchScenes("game");
            });

            break;
        case "game":
            //game code goes here

            //decrement cooldowns
            if(spawnCooldown > 0){
                spawnCooldown --;
            }
            if(bulletCooldown > 0){
                bulletCooldown --;
            }
            if(missleCooldown > 0){
                missleCooldown --;
            }

            //spawn player
            ctx.drawImage(player.img, player.x, player.y, player.w, player.h);

            //player angle follows mouse position
            player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);

            break;
        case "gameover":
            //game over code goes here

            

            break;
    }
}
