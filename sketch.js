

let snow = [];


function setup() {
  createCanvas(400, 400);
}

function draw() {
    background(100, 140, 200);


    if(mouseIsPressed){
        snow.push(new snowflake(mouseX, mouseY))
    }

    for(let i = 0; i < snow.length; i++) {
        snow[i].display();
        snow[i].update();
    }

   

    //snowy background
    push()
    noStroke()
    rect(0, 350, 525, 50);
    pop()


    //Snowman
 push()
    fill("brown")
    noStroke()
    rotate(-.7)
    rect(0, 195, 5, 70)
    pop()

 push()
    fill("brown")
    noStroke()
    rotate(.6)
    rect(298, -25, 5, 70)
    pop()



    push()
    noStroke()
    circle(200, 300, 145);
    circle(200, 200, 85);
    circle(200, 140, 55);
    pop()


    push()
    fill("black")
    circle(190, 135, 5);
    circle(210, 135, 5);
    circle(210, 153, 3);
    circle(190, 153, 3);
    circle(200, 155, 3);
    pop()

    push()
    fill("black")
    circle(200, 180, 10)
    circle(200, 200, 10)
    circle(200, 220, 10)
    pop()

    push()
    fill("orange");
    triangle(170, 145, 200, 140, 200, 145)
    pop()

if(mouseIsPressed){
        snow.push(new snowflake(mouseX, mouseY))
    }

    for(let i = 0; i < snow.length; i++) {
        snow[i].display();
        snow[i].update();
    }

    textSize(10)
    text("Click for Snow", 180, 330);

} 

class snowflake {
        constructor(tx, ty){
            this.tx = random(width);
            this.ty = random(height);
            this.size = random(2, 10);
            this.tilt = random(-.5,.5);
        }

        display() {
            ellipse(this.tx, this.ty, this.size)
        }

        update(){
            this.tx++
            this.ty += this.tilt
        }


    }