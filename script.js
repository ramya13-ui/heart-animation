let stage;
let w;
let h;

let hearts=[];

function init(){

const canvas=document.getElementById("canvas");

w=window.innerWidth;
h=window.innerHeight;

canvas.width=w;
canvas.height=h;

stage=new createjs.Stage(canvas);

createText();

for(let i=0;i<250;i++){

createHeart();

}

createjs.Ticker.framerate=60;
createjs.Ticker.addEventListener("tick",tick);

}

function createText(){

let text=new createjs.Text(
"The longer I'm with you\nThe more I love you ❤️",
"bold 30px Arial",
"#ffffff"
);

text.textAlign="center";
text.x=w/2;
text.y=h/2;

text.shadow=new createjs.Shadow(
"#ff4da6",
0,
0,
25
);

stage.addChild(text);

}

function createHeart(){

let heart=new createjs.Text(
"❤",
`${Math.random()*30+15}px Arial`,
randomColor()
);

heart.x=Math.random()*w;
heart.y=h+Math.random()*400;

heart.alpha=Math.random();

heart.speed=Math.random()*3+1;

heart.shadow=new createjs.Shadow(
heart.color,
0,
0,
20
);

hearts.push(heart);

stage.addChild(heart);

}

function tick(){

for(let heart of hearts){

heart.y-=heart.speed;

heart.x+=Math.sin(heart.y/50);

if(heart.y<-50){

heart.y=h+50;
heart.x=Math.random()*w;

}

}

stage.update();

}

function randomColor(){

const colors=[
"#ff0066",
"#ff1493",
"#ff66b2",
"#ff3399",
"#ff80bf",
"#ff4da6",
"#ff99cc"
];

return colors[Math.floor(Math.random()*colors.length)];

}