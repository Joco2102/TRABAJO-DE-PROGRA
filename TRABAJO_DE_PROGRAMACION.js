//Colores
let misColores = {
  ultramar: [25, 34, 130],
  cobalto:  [16, 62, 150],
  grisaceo: [108, 126, 152],
  petroleo: [13, 42, 62]
};
// arreglos para guardar cositas ( se vienen cositas)
let lunasGuardadas = []; // Guarda las curvas o medialunas
let rayasGuardadas = []; // Guarda las líneas
let lunaActual = null; // La medialuna que se está haciendo ahora
let rayaActual = null; // La línea que se está haciendo ahora

let proximaLunaY;          
let deformacionFuerte = 1.0;
let semillaRuidoGlobal = 0;


function setup() {
  let lienzo = createCanvas(880, 660); 
  proximaLunaY = height * 0.22; // Altura inicial para las medialunas
  noStroke();
}

function draw() {
  background(241, 234, 215); 
  if (keyIsDown(65)) { // Tecla A si esta funcion demierda no reconoce texto xd hay que buscar el numero de la tecla
    if (lunaActual === null) {
      randomSeed(millis() + hour() + minute() + second());
      lunaActual = nuevaLuna();
    }
    lunaActual.agrandar(keyIsDown(81)); // tecla Q, hace más intensa la forma
  }
  
  if (keyIsDown(83)) { // Tecla S para las rayas
    if (rayaActual === null) {
      randomSeed(millis() + hour() + minute() + second());
      rayaActual = nuevaRaya();
    }
    rayaActual.agrandar(keyIsDown(81));
  }
  
  for (let r of rayasGuardadas) {
    r.dibujar();
  }
  if (rayaActual) {
    rayaActual.dibujar();
  }
  
  for (let l of lunasGuardadas) {
    l.dibujar();
  }
  if (lunaActual) {
    lunaActual.dibujar();
  }
}
function keyReleased() {
  if (key === 'a' || key === 'A') {
    if (lunaActual) lunasGuardadas.push(lunaActual);
    lunaActual = null;
  }
  if (key === 's' || key === 'S') {
    if (rayaActual) rayasGuardadas.push(rayaActual);
    rayaActual = null;
  }
}

function keyPressed() {
  if (key === 't' || key === 'T') {
    semillaRuidoGlobal = random(1000);
    deformacionFuerte = random(0.9, 2.2);
    if (lunaActual) lunaActual.cambiarBordes();
    if (rayaActual) rayaActual.cambiarBordes();
  }
}

// Funciones
function nuevaLuna() {
  let radio = random(120, 150);
  let centroX = width / 2 + random(-20, 20); 
  let centroY = proximaLunaY + radio * 0.35;
  
  let listaColores = ['ultramar', 'cobalto', 'petroleo'];
  let colorElegido = random(listaColores);
  let inclinacion = random(-0.15, 0.15); 

  proximaLunaY += radio * 0.45; 
  if (proximaLunaY > height * 0.70) {
    proximaLunaY = height * 0.18 + random(0, 30); 
  }
  return new Medialuna(centroX, centroY, radio, colorElegido, inclinacion);
}

function nuevaRaya() {
  let inicioX;
  if (random() < 0.5) {
    inicioX = random(width * 0.05, width * 0.22); 
  } else {
    inicioX = random(width * 0.68, width * 0.88); 
  }
  
  let inicioY = random(height * 0.15, height * 0.85);
  let anguloGrados = random(45, 65);
  let grosorMax = random(13, 18);
  let listaColores = ['ultramar', 'grisaceo', 'petroleo'];
  let colorElegido = random(listaColores);
  let largoMaximo = random(160, 240);
  return new RayaDiagonal(inicioX, inicioY, anguloGrados, grosorMax, colorElegido, largoMaximo);
}

function aclararColor(col, t) { // esta funcuion aclara el color para que parezca que e aguo un pooco la pintura
  return [
    lerp(col[0], 241, t),
    lerp(col[1], 234, t),
    lerp(col[2], 215, t)
  ];
}

function oscurecerColor(col, t) { //esta funcion hace que parezca que se junta pigmento como si fuera una pintura real
  return [col[0] * (1 - t), col[1] * (1 - t), col[2] * (1 - t)];
}
