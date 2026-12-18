var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000 / 60
var timer = setInterval(main, fps)
var funcTimer = setInterval(calculateTimer, 1000);
var seconds = 0;

function calculateTimer() {
    if (states == "game") {
        seconds += 1;
        console.log(seconds)
    }
}

// Switch scenes function
function switchScenes(nameOfScene) {
    states = nameOfScene;
}



let mouseX = 0;
let mouseY = 0;

//track mouse relative to canvas
document.addEventListener('mousemove', (event) => {
    const rect = c.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
    document.body.style.cursor = "crosshair";

    //   console.log(`X: ${mouseX}, Y: ${mouseY}`);
});

//healthPack
var healthPacks = [];

//enemies defeated counter
var kills = 0;

var states = ["title", "game", "gameover"];
var states = "title";

//timer for explosion duration
var explosionTimer = 0;

//enemy spawn cooldown timer
var spawnCooldown = 0;

//bullet firing cooldown timer
var bulletCooldown = 0;

//missle firing cooldown timer
var missleCooldown = 0;

//thruster cooldown timer
var thrusterCooldown = 0;



//player object with properties for position, size, angle, and health
var player = {
    img: document.getElementById('ship'),
    x: c.width / 2,
    y: c.height / 2,
    w: 25,
    h: 25,
    angle: 0,
    health: 100,
};

player.MoveX = 0;
player.MoveY = 0;


//simulates space friction and acceleration
var acceleration = 5;
var friction = 0.99;

//random side variable
var side = 0

//create enemies array
var enemies = [];

//enemy bullet array
var enemyBullets = [];

//array for bullets
var bullets = [];

//array for missles
var missles = [];

//healthPacks array to store multiple health packs
var healthPacks = [];

var previousHealthSpawn = 0;


function bulletToEnemy(bullet, enemy) {

}



//game loop
function main() {
    //clear canvas
    ctx.clearRect(0, 0, c.width, c.height);

    //background image
    ctx.drawImage(document.getElementById('space'), 0, 0, c.width, c.height);



    //state switcher
    switch (states) {
        case "title":
            //title screen code goes here

            //draw title text
            ctx.fillStyle = "white";
            ctx.font = "50px Arial";
            ctx.textAlign = "center";
            ctx.fillText("Star Survivor", c.width / 2, c.height / 2 - 100);

            //draw instructions text
            ctx.font = "30px Arial";
            ctx.fillText("Click to Start", c.width / 2, c.height / 2);

            //controls instructions
            ctx.font = "20px Arial";
            ctx.fillText("Click to fire bullets", c.width / 2, c.height / 2 + 100);
            ctx.fillText("Press F to fire missiles", c.width / 2, c.height / 2 + 120);
            ctx.fillText("Spacebar to use thrusters", c.width / 2, c.height / 2 + 140);
            ctx.fillText("Mouse to Aim", c.width / 2, c.height / 2 + 160);

            ctx.fillText("TIP: Enemies with shields will block missiles", c.width / 2, c.height / 2 + 200);
            ctx.fillText("ALSO: Defeating enemies will restore health", c.width / 2, c.height / 2 + 220);

            //click to start game
            if(mouse.pressed)
            {
                switchScenes("game");
            }

            break;
        case "game":
            //game code goes here

            //timer

            funcTimer++;

            //decrement cooldowns
            if (spawnCooldown > 0) {
                spawnCooldown--;
            }
            if (bulletCooldown > 0) {
                bulletCooldown--;
            }
            if (missleCooldown > 0) {
                missleCooldown--;
            }
            if (thrusterCooldown > 0) {
                thrusterCooldown--;
            }



            //spawn player
            //get angle between player and mouse
            player.angle = Math.atan2(mouseY - player.y, mouseX - player.x);
            // console.log(player.angle)


            //update sprite to face mouse
            ctx.save();
            ctx.translate(player.x, player.y);
            ctx.rotate(player.angle + Math.PI / 2); //rotate player to face mouse
            ctx.drawImage(player.img, -player.w / 2, -player.h / 2, player.w, player.h);
            ctx.restore();


            //movement
            player.MoveX *= friction;
            player.MoveY *= friction;
            player.x += player.MoveX;
            player.y += player.MoveY;

            //move in direction of mouse when spacebar is pressed
            if (sp && thrusterCooldown <= 0) {
                player.MoveX += Math.cos(player.angle) * acceleration;
                player.MoveY += Math.sin(player.angle) * acceleration;
                thrusterCooldown = 60;
            }

            //keep player within canvas bounds
            if (player.x < 25) {
                player.x = 25;
            }
            if (player.x > c.width - player.w) {
                player.x = c.width - player.w;
            }
            if (player.y < 25) {
                player.y = 25;
            }
            if (player.y > c.height - player.h) {
                player.y = c.height - player.h;
            }

            //fire bullets when mouse is clicked from sprite position
            if (mouse.pressed && bulletCooldown <= 0) {
                bullets.push({
                    x: player.x,
                    y: player.y,
                    width: 5,
                    height: 5,
                    angle: player.angle,
                    speed: 10,
                    color: "white"
                });
                bulletCooldown = 20;
            }
            //bullets move towards target
            for (var i = bullets.length - 1; i >= 0; i--) {
                bullet = bullets[i];
                //move bullet.x and bullet.y towards cursor position
                bullet.x += Math.cos(bullet.angle) * bullet.speed;
                bullet.y += Math.sin(bullet.angle) * bullet.speed;


                ctx.save();
                ctx.translate(bullet.x, bullet.y);
                ctx.rotate(bullet.angle + Math.PI / 2);
                ctx.drawImage(document.getElementById("bluelaser"), -5, -5, 10, 10);
                ctx.restore();


                if (bullet.x > canvas.width || bullet.x < 0 || bullet.y > canvas.height || bullet.y < 0) {
                    bullets.splice(i, 1);
                    continue;
                }


            }

            //fire missles when F is pressed from sprite position
            if (f && missleCooldown <= 0) {
                missles.push({
                    x: player.x,
                    y: player.y,
                    width: 8,
                    height: 8,
                    angle: player.angle,
                    speed: 5,
                    color: "yellow"
                });
                missleCooldown = 180;
            }
            for (var n = missles.length - 1; n >= 0; n--) {
                missle = missles[n];
                missle.x += Math.cos(missle.angle) * missle.speed;
                missle.y += Math.sin(missle.angle) * missle.speed;

                ctx.save();
                ctx.translate(missle.x, missle.y);
                ctx.rotate(missle.angle + Math.PI / 2);
                ctx.drawImage(document.getElementById("yellowlaser"), -5, -5, 20, 20);
                ctx.restore();

                

                if (missle.x > c.width || missle.x < 0 || missle.y > c.height || missle.y < 0) {
                    missles.splice(n, 1);
                    continue;
                }


            }

            //create enemies in random locations off the canvas
            if (spawnCooldown <= 0) {
                side = Math.floor(Math.random() * 4)
                if (side === 0) { //top
                    x = Math.random() * c.width;
                    y = -enemy.height;
                }
                if (side === 1) { //right
                    x = c.width;
                    y = Math.random() * c.height;
                }
                if (side === 2) {//bottom
                    x = Math.random() * c.width;
                    y = c.height + enemy.height;
                }
                if (side === 3) { //left
                    x = -(enemy.width);
                    y = Math.random() * c.height;
                }
                enemies.push({
                    x: x,
                    y: y,
                    width: 50,
                    height: 50,
                    angle: 0,
                    speed: Math.random() * 1.5 + 0.5, //random speed between 0.5 and 2
                    health: 100,
                    shield: Math.random() < 0.3,
                    shieldOn: false,
                    shieldHealth: 100,
                    color: "red"
                })
                spawnCooldown = 200;
            }
            //spawn enemies and handle their movement and drawing
            for (var j = enemies.length - 1; j >= 0; j--) {
                enemy = enemies[j];

                enemy.angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);

                enemy.x += Math.cos(enemy.angle) * enemy.speed;
                enemy.y += Math.sin(enemy.angle) * enemy.speed;

                ctx.save();
                ctx.translate(enemy.x, enemy.y);

                ctx.rotate(enemy.angle + Math.PI / 2);
                ctx.drawImage(document.getElementById('enemy'), -enemy.width / 2, -enemy.height / 2, enemy.width, enemy.height);
                ctx.restore();



                var barWidth = 50;
                var barX = enemy.x - barWidth / 2;

                ctx.fillStyle = "red";
                ctx.fillRect(barX, enemy.y - enemy.height / 2 - 20, barWidth, 5);

                ctx.fillStyle = "green";
                ctx.fillRect(barX, enemy.y - enemy.height / 2 - 20, enemy.health / 2, 5);



                if (!enemy.shield) {
                    enemy.shieldHealth = 0;
                }
                ctx.fillStyle = "cyan";
                ctx.fillRect(barX, enemy.y - enemy.height / 2 - 30, enemy.shieldHealth / 2, 5);


                //hitbox for shooting enemy
                for (var k = bullets.length - 1; k >= 0; k--) {
                    var enemyLeft = enemy.x - enemy.width / 2;
                    var enemyTop = enemy.y - enemy.height / 2;
                    var bulletSize = 5;
                    var hitboxBulletToEnemy =
                        bullets[k].x + bulletSize > enemyLeft &&
                        bullets[k].x < enemyLeft + enemy.width &&
                        bullets[k].y + bulletSize > enemyTop &&
                        bullets[k].y < enemyTop + enemy.height;



                    if (hitboxBulletToEnemy) {
                        if (enemy.shieldHealth > 0) {
                            enemy.shieldHealth -= 20;
                            bullets.splice(k, 1);
                            continue;
                        }
                        if (enemy.shieldHealth <= 0) {
                            enemy.health -= 5;
                            bullets.splice(k, 1);
                            continue;
                        }
                        

                    }
                    if (enemy.health <= 0) {
                            enemies.splice(k, 1);
                            ctx.drawImage(document.getElementById("explosion"), enemy.x - enemy.width / 2, enemy.y - enemy.height / 2, enemy.width, enemy.height);
                            kills += 1;
                            continue;
                        }
                    
                    
                }

                //enemies firing at player randomly
                if (Math.random() < 0.01) {
                    var bulletSpeed = 2.5;
                    enemyBullets.push({
                        x: enemy.x,
                        y: enemy.y,
                        angle: enemy.angle,
                        vx: Math.cos(enemy.angle) * bulletSpeed,
                        vy: Math.sin(enemy.angle) * bulletSpeed
                    });
                }
                //bullets move towards player
                // for (var q = enemyBullets.length - 1; q >= 0; q--) {
                //     var enemyBullet = enemyBullets[q];
                //     enemyBullet.x += enemyBullet.vx;
                //     enemyBullet.y += enemyBullet.vy;
                //     // ctx.fillStyle = "red";
                //     // ctx.fillRect(enemyBullet.x, enemyBullet.y, 15, 5);

                //     //remove enemy bullet if it goes off screen
                //     if (enemyBullet.x < 0 || enemyBullet.x > c.width || enemyBullet.y < 0 || enemyBullet.y > c.height) {
                //         enemyBullets.splice(q, 1);
                //         continue;
                //     }
                // }

                for (var m = missles.length - 1; m >= 0; m--) {
                    var enemyLeft = enemy.x - enemy.width / 2;
                    var enemyTop = enemy.y - enemy.height / 2;
                    var missleSize = 8;
                    var hitboxMissleToEnemy =
                        missles[m].x + missleSize > enemyLeft &&
                        missles[m].x < enemyLeft + enemy.width &&
                        missles[m].y + missleSize > enemyTop &&
                        missles[m].y < enemyTop + enemy.height;

                    //remove enemy when health is 0
                    if (hitboxMissleToEnemy) {
                        if (enemy.shieldHealth <= 0) {
                            enemies.splice(j, 1)
                            missles.splice(m, 1);
                            //explosion at enemy location which lasts for a short duration
                            ctx.drawImage(document.getElementById("explosion"), enemy.x - enemy.width / 2, enemy.y - enemy.height / 2, enemy.width, enemy.height);

                            kills += 1;
                            continue;
                        }
                        if (enemy.shieldHealth > 0) {
                            missles.splice(m, 1);
                            continue;
                        }
                        }


                    }
                    
                    //if player health drops to 0 or below, switch to gameover scene
                    if (player.health <= 0) {
                        switchScenes("gameover");
                    }

                    //if enemy collides with player = gameover
                    var playerHitbox =
                        player.x < enemy.x + 50 &&
                        player.x + 25 > enemy.x &&
                        player.y < enemy.y + 50 &&
                        player.y + 25 > enemy.y;

                    if (playerHitbox) {
                        switchScenes("gameover");
                    }

                }
                console.log(kills);
            //draw and update enemy bullets
            for (var q = enemyBullets.length - 1; q >= 0; q--) {
                var enemyBullet = enemyBullets[q];
                enemyBullet.x += enemyBullet.vx;
                enemyBullet.y += enemyBullet.vy;
                ctx.save();
                ctx.translate(enemyBullet.x, enemyBullet.y);
                ctx.rotate(enemyBullet.angle + Math.PI / 2);
                ctx.drawImage(document.getElementById("redlaser"), -5, -5, 15, 15);
                ctx.restore();
                
                

                //remove enemy bullet if it goes off screen
                if (enemyBullet.x < 0 || enemyBullet.x > c.width || enemyBullet.y < 0 || enemyBullet.y > c.height) {
                    enemyBullets.splice(q, 1);
                    continue;
                }

                //if enemy bullet colides with player do damage and remove bullet
                var playerHitbox =
                    player.x < enemyBullet.x + 5 &&
                    player.x + 25 > enemyBullet.x &&
                    player.y < enemyBullet.y + 5 &&
                    player.y + 25 > enemyBullet.y;

                if (playerHitbox) {
                    player.health -= 20;
                    enemyBullets.splice(q, 1);
                    continue;
                }
            }
            
            //every 5 kills spawn a health pack
            if (kills > 0 && kills % 5 === 0 &&  previousHealthSpawn !== kills && healthPacks.length <= 0) {
                healthPacks.push({
                    x: Math.random() * (c.width - 25),
                    y: Math.random() * (c.height - 25),
                    w: 25,
                    h: 25,
                    color: "green"
                });
                previousHealthSpawn = kills;
            }

            //draw health packs and check for collision with player
            for (var h = healthPacks.length - 1; h >= 0; h--) {
                var healthPack = healthPacks[h];
                ctx.drawImage(document.getElementById("health"), healthPack.x, healthPack.y, healthPack.w, healthPack.h);

                var playerHitbox =
                    player.x < healthPack.x + healthPack.w &&
                    player.x + 25 > healthPack.x &&
                    player.y < healthPack.y + healthPack.h &&
                    player.y + 25 > healthPack.y;

                if (playerHitbox) {
                    player.health += 20;
                    if (player.health > 100) {
                        player.health = 100;
                    }
                    healthPacks.splice(h, 1);
                }
            }
            
            
            //draw player health bar
            ctx.fillStyle = "red";
            ctx.fillRect(player.x - 25, player.y - 40, 50, 5);
            ctx.fillStyle = "green";
            ctx.fillRect(player.x - 25, player.y - 40, player.health / 2, 5);


            break;
        case "gameover":
            //game over code goes here

            //reset game state
            player.health = 100;
            enemies.length = 0;
            enemyBullets.length = 0;
            bullets.length = 0;
            healthPacks.length = 0;
            player.x = c.width / 2;
            player.y = c.height / 2;
            previousHealthSpawn = 0;


            ctx.fillStyle = "white";
            ctx.font = "50px Arial";
            ctx.textAlign = "center";
            ctx.fillText("Game Over", c.width / 2, c.height / 2 - 100);

            ctx.fillStyle = 'white';
            ctx.font = "30px Arial";
            ctx.fillText("Final Time: " + seconds + " seconds", c.width / 2, c.height / 2 + 20);

            ctx.fillStyle = 'white';
            ctx.font = "30px Arial";
            ctx.fillText("Enemies Defeated: " + kills, c.width / 2, c.height / 2 + 60);

            ctx.fillStyle = 'white';
            ctx.font = "20px Arial";
            ctx.fillText("Press ENTER to Restart", c.width / 2, c.height / 2 + 90);

            //restart game on Enter key press
            if (enter) {
                seconds = 0;
                kills = 0;
                switchScenes("game");
            }

            break;
    }
}
