const canvas =
document.getElementById(
"canvas"
);

const ctx =
canvas.getContext(
"2d"
);

canvas.width = window.innerWidth;

canvas.height =
window.innerHeight - 60;

let drawing = false;

canvas.addEventListener(
"mousedown",
() => {
drawing = true;
}
);

canvas.addEventListener(
"mouseup",
() => {
drawing = false;
ctx.beginPath();
}
);

canvas.addEventListener(
"mousemove",
draw
);

function draw(e){

if(!drawing) return;

ctx.lineWidth =
document.getElementById(
"brushSize"
).value;

ctx.lineCap = "round";

ctx.strokeStyle =
document.getElementById(
"colorPicker"
).value;

ctx.lineTo(
e.clientX,
e.clientY - 60
);

ctx.stroke();

ctx.beginPath();

ctx.moveTo(
e.clientX,
e.clientY - 60
);

}

document.getElementById(
"clearBtn"
).addEventListener(
"click",
() => {

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

});
