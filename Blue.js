const canvas = document.getElementById('BlueCanvas');
const tasoy = canvas.getContext('2d'); //Grab the toolbox
const Scale = 8; //Scale each "pixel" is 5x5 units

//Using fillRect(x, y, w, h) for the "solid tool"
function actwo(x, y, w, h, color) {
    tasoy.fillStyle = color; // Set the state
    tasoy.fillRect(x*Scale, y*Scale, w*Scale, h*Scale);
}

    actwo(4, 1, 4, 1, '#000');//head
    actwo(3, 2, 6, 6, '#000')//body
    actwo(4, 2, 4, 3, '#fff');//face
    actwo(4, 5, 4, 3, '#fff');//belly
    actwo(5, 3, 1, 1, '#000'); //eyes
    actwo(7, 3, 1, 1, '#000');//eyes
    actwo(6, 4, 1, 1, '#ff9800');//beak
    actwo(2, 3, 1, 3, '#000');//left wing
    actwo(9, 3, 1, 3, '#000');//right wing
    actwo(4, 7, 2, 1, '#ff9800');//left foot
    actwo(6, 8, 2, 1, '#ff9800');//right wing