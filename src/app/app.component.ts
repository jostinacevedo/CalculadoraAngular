import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  pantalla: string = '0';
  operandoA: number = 0;
  operacion: string = '';
  esperandoSegundoNumero: boolean = false;

  presionarNumero(num: string) {
    if (this.pantalla === '0' || this.esperandoSegundoNumero) {
      this.pantalla = num;
      this.esperandoSegundoNumero = false;
    } else {
      this.pantalla += num;
    }
  }

  presionarOperacion(op: string) {
    this.operandoA = parseFloat(this.pantalla);
    this.operacion = op;
    this.esperandoSegundoNumero = true;
  }

  limpiar() {
    this.pantalla = '0';
    this.operandoA = 0;
    this.operacion = '';
    this.esperandoSegundoNumero = false;
  }

  calcular() {
    const operandoB = parseFloat(this.pantalla);
    let resultado = 0;

    switch (this.operacion) {
      case '+': resultado = this.operandoA + operandoB; break;
      case '-': resultado = this.operandoA - operandoB; break;
      case '*': resultado = this.operandoA * operandoB; break;
      case '/': resultado = operandoB !== 0 ? this.operandoA / operandoB : 0; break;
      default: return; // No hace nada si no hay operación
    }

    this.pantalla = resultado.toString();
    this.operacion = '';
    this.esperandoSegundoNumero = false;
  }
}