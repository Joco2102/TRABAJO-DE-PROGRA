class RayaDiagonal {
  constructor(inicioX, inicioY, anguloGrados, grosorMax, colorElegido, largoMaximo) {
    this.x = inicioX;
    this.y = inicioY;
    this.anguloRadianes = radians(anguloGrados);
    this.grosorMax = grosorMax;
    this.nombreColor = colorElegido;
    this.largoMaximo = largoMaximo;
    
    this.semillaPropia = floor(random(100000));
    this.transparenciaBase = random(30, 60);

    this.tiempoDibujo = 0;
    this.tiempoFinal = 120;
    this.fuerzaColor = 1.0;
    this.modificadorGrosor = 1.0;
  }

  agrandar(modificadorQ) {
    this.tiempoDibujo++;
    if (modificadorQ) {
      this.fuerzaColor = min(this.fuerzaColor + 0.02, 2.2);
      this.modificadorGrosor = min(this.modificadorGrosor + 0.015, 2.0);
    }
  }

  cambiarBordes() {
    this.semillaPropia = floor(random(100000));
  }

  dibujar() {
    let progreso = constrain(this.tiempoDibujo / this.tiempoFinal, 0, 1);
    let largoActual = this.largoMaximo * (1 - pow(1 - progreso, 3));
    if (largoActual < 5) return;

    let colorBase = misColores[this.nombreColor];
    
    // CONGELADOR DE TEMBLOR
    randomSeed(this.semillaPropia);
    noiseSeed(this.semillaPropia);

    push();
    translate(this.x, this.y);
    rotate(-this.anguloRadianes);

    let pasadasPincel = 7;
    for (let p = 0; p < pasadasPincel; p++) {
      let anchoRaya = this.grosorMax * this.modificadorGrosor * random(0.6, 1.1);
      let moverY = random(-this.grosorMax * 0.3, this.grosorMax * 0.3) * this.modificadorGrosor;
      
      fill(colorBase[0], colorBase[1], colorBase[2], 
           constrain(this.transparenciaBase * this.fuerzaColor * random(0.55, 1.1), 0, 255));

      beginShape();
      let pasos = 12;
      let mitadLargo = largoActual / 2;

      for (let i = 0; i <= pasos; i++) {
        let t = i / pasos;
        let posX = lerp(-mitadLargo, mitadLargo, t);
        let puntasFinitas = pow(sin(PI * t), 0.35); 
        let n = noise(this.semillaPropia + i * 0.4, p * 0.7);
        curveVertex(posX, moverY - (anchoRaya / 2) * puntasFinitas + (n - 0.5) * anchoRaya * 0.5);
      }
      for (let i = pasos; i >= 0; i--) {
        let t = i / pasos;
        let posX = lerp(-mitadLargo, mitadLargo, t);
        let puntasFinitas = pow(sin(PI * t), 0.35);
        let n = noise(this.semillaPropia + 90 + i * 0.4, p * 0.7);
        curveVertex(posX, moverY + (anchoRaya / 2) * puntasFinitas + (n - 0.5) * anchoRaya * 0.5);
      }
      endShape(CLOSE);
    }
    pop();
  }
}
//es igual a la clase medialuna pero con rayas xd
