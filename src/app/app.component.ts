import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'fundamentos';

 nombre: string = "Nicolas";
 edad: number = 21;
 contador: number = 0;
 
 menosDiez(){
  this.contador = this.contador - 10;
 }
 
 decrementar(){
  this.contador = this.contador - 1;
 }

 incrementar(){
  this.contador = this.contador + 1;
 }

 masDiez(){
  this.contador = this.contador +10;
 }

 reset(){
  this.contador = 0;
 }

 mostrarInfo() {
  alert(`Hola, soy ${this.nombre} y tengo ${this.edad} años. Y estoy aprendiendo angular y si entiendo`);
  alert("De momento");
  alert("Creo...");
}
}
