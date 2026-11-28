function calcularPromedio(notas) {
  var suma = 0;
  for (var i = 0; i < notas.length; i++) {
    suma = suma + notas[i];
  }
  return suma / notas.length;
}

function estado(p) {
  if (p >= 3) {
    return 'Aprobado';
  } else {
    if (p >= 2) {
      return 'Recupera';
    } else {
      return 'Reprobado';
    }
  }
}

// cd C:\Users\Aprendiz\Documents\taller-calidad; &"C:\Users\Aprendiz\node-v26.13.1-win-x64\node.exe" node_modules\npm\bin\npm-cli.js test
// cd C:\Users\Aprendiz\Documents\taller-calidad; &"C:\Users\Aprendiz\node-v26.13.1-win-x64\node.exe" node_modules\npm\bin\npm-cli.js COMANDO

module.exports = { calcularPromedio, estado };