// trabajo 
const estudiantes = ["Ana", "Pedro", "Lucía", "Carlos", "Sofía"];

let registroNotas = [];

for (let i = 0; i < estudiantes.length; i++) {
    let nota = parseFloat(prompt("Ingrese la nota final de " + estudiantes[i]));
    registroNotas.push(nota);
    if (nota >= 4.0) {
        alert(estudiantes[i] + " aprobado/a");
    } else {
        alert(estudiantes[i] + " reprobado/a");
    }
}
alert("Resumen del semestre: " + registroNotas);