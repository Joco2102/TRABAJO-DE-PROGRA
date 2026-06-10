class Medialuna {
  constructor(centroX, centroY, tamanoMax, colorElegido, inclinacion) {
    this.x = centroX;
    this.y = centroY;
    this.tamanoMax = tamanoMax;
    this.nombreColor = colorElegido;
    this.inclinacion = inclinacion;
    
    this.anguloInicio = PI * 0.92 + this.inclinacion;
    this.aperturaArco = PI * 1.16;
    this.semillaPropia = floor(random(100000)); // esto congela la forma del dibujo
    this.aplastado = random(0.88, 1.04);
    this.arrugado = random(1.3, 2.1);

    this.tiempoDibujo = 0;
    this.tiempoFinal = 150;
    this.fuerzaColor = 1.0;
    this.deformacionPropia = 1.0;
  }

  agrandar(modificadorQ) {
    this.tiempoDibujo++;
    if (modificadorQ) {
      this.fuerzaColor = min(this.fuerzaColor + 0.02, 2.2); // Hace el color más opaco y grueso
    }
  }

  cambiarBordes() {
    this.deformacionPropia = deformacionFuerte;
    this.semillaPropia = floor(random(100000));
  }

  dibujar() {
    let progreso = constrain(this.tiempoDibujo / this.tiempoFinal, 0, 1);
    let radioActual = this.tamanoMax * (1 - pow(1 - progreso, 3));
    if (radioActual < 5) return;

    let colorBase = misColores[this.nombreColor];

    // tuve que poner esto por que el dibujo temblaba xd
    randomSeed(this.semillaPropia);
    noiseSeed(this.semillaPropia);

    // esto hace la medialuna mas oscura
    for (let c = 0; c < 11; c++) {
      let puntos = this.hacerBordes(radioActual, random(0.96, 1.06), random(-5, 5), -radioActual * 0.04 + random(-4, 4), c);
      this.pintarForma(puntos, oscurecerColor(colorBase, random(0.2, 0.45)), 15 * this.fuerzaColor);
    }

    // esto hace el degrade
    for (let c = 0; c < 12; c++) {
      let puntos = this.hacerBordes(radioActual, random(0.52, 0.86), random(-7, 7), radioActual * 0.07 + random(-5, 7), 14 + c);
      this.pintarForma(puntos, aclararColor(colorBase, random(0.32, 0.6)), 15 * this.fuerzaColor);
    }

    // aca hace que el centro sea transparente asi parece mas una acuarela
    for (let c = 0; c < 6; c++) {
      let puntos = this.hacerCentroVacio(this.x + random(-8, 8), this.y + radioActual * 0.12 + random(-8, 8),
                                       radioActual * random(0.3, 0.46), radioActual * random(0.34, 0.52),
                                       this.semillaPropia + 70 + c, c);
      this.pintarForma(puntos, aclararColor(colorBase, random(0.68, 0.85)), 13 * this.fuerzaColor);
    }
  }

  hacerBordes(r, escala, moverX, moverY, capa) {
    let puntos = [];
    let radioEscalado = r * escala;
    let pasos = 16;
    let def = this.deformacionPropia;

    // Calcula el arco para rarriba
    for (let i = 0; i <= pasos; i++) {
      let t = i / pasos;
      let ang = this.anguloInicio + this.aperturaArco * t;
      let n = noise(semillaRuidoGlobal + this.semillaPropia + cos(ang) * this.arrugado + 7,
                    semillaRuidoGlobal + this.semillaPropia + sin(ang) * this.arrugado + 7, capa * 0.17);
      let radioConRuido = radioEscalado * (1 + (n - 0.5) * 0.5 * def);
      puntos.push([this.x + moverX + cos(ang) * radioConRuido, this.y + moverY + sin(ang) * radioConRuido * this.aplastado]);
    }

    // esto hace que los arcos se cierren en punta para formar una medialuna
    for (let i = pasos; i >= 0; i--) {
      let t = i / pasos;
      let ang = this.anguloInicio + this.aperturaArco * t;
      let grosorPuntas = 0.62 * pow(sin(PI * t), 0.62);
      let n = noise(semillaRuidoGlobal + this.semillaPropia + 60 + cos(ang) * this.arrugado,
                    semillaRuidoGlobal + this.semillaPropia + 60 + sin(ang) * this.arrugado, capa * 0.17);
      let radioConRuido = radioEscalado * (1 - grosorPuntas) * (1 + (n - 0.5) * 0.38 * def);
      puntos.push([this.x + moverX + cos(ang) * radioConRuido, this.y + moverY + sin(ang) * radioConRuido * this.aplastado]);
    }
    return puntos;
  }

  hacerCentroVacio(cx, cy, rx, ry, semilla, capa) {
    let puntos = [];
    let pasos = 13;
    for (let i = 0; i < pasos; i++) {
      let ang = TWO_PI * i / pasos;
      let n = noise(semillaRuidoGlobal + semilla + cos(ang) * 1.4 + 3,
                    semillaRuidoGlobal + semilla + sin(ang) * 1.4 + 3, capa * 0.2);
      let deformar = 1 + (n - 0.5) * 0.7 * this.deformacionPropia;
      puntos.push([cx + cos(ang) * rx * deformar, cy + sin(ang) * ry * deformar]);
    }
    return puntos;
  }

  pintarForma(puntos, col, alfa) {
    fill(col[0], col[1], col[2], constrain(alfa, 0, 255));
    beginShape();
    if (puntos.length > 0) {
      curveVertex(puntos[puntos.length - 1][0], puntos[puntos.length - 1][1]);
      for (let p of puntos) curveVertex(p[0], p[1]);
      curveVertex(puntos[0][0], puntos[0][1]);
      curveVertex(puntos[1][0], puntos[1][1]);
    }
    endShape(CLOSE);
  }
}
