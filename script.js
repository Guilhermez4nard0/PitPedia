const pilotos = [
    { numero: 1, nome: "Lando Norris", equipe: "mclaren" },
    { numero: 3, nome: "Max Verstappen", equipe: "red-bull" },
    { numero: 5, nome: "Gabriel Bortoleto", equipe: "audi" }
];

console.log(pilotos);
console.log(pilotos.length);

for (const piloto of pilotos) {
    console.log(piloto.nome);
}