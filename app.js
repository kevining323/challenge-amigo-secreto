// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];



function agregarAmigo() {
  const nuevoAmigo = document.getElementById("amigo").value;
  if (nuevoAmigo) {
    let txt = "";
    amigos.push(nuevoAmigo);
    amigos.forEach(myFunction);
    document.getElementById("listaAmigos").innerHTML = txt;
    function myFunction(value, index, array) {
      txt += value + "<br>"; 
    }
  }
  else{
    alert("Por favor ingresa un nombre.");
  }
}



function sortearAmigo() {
  if (amigos.length > 0) {
    const amigoSorteado = amigos[Math.floor(Math.random() * amigos.length)];
    alert("El amigo secreto es: " + amigoSorteado);
  } else {
    alert("No hay amigos para sortear.");
  }
}