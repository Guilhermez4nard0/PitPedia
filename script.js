const pilotos = [
    { numero: 10, nome: "Pierre Gasly", equipe: "Alpine" },
    { numero: 43, nome: "Franco Colapinto", equipe: "Alpine" },
    { numero: 14, nome: "Fernando Alonso", equipe: "Aston Martin" },
    { numero: 18, nome: "Lance Stroll", equipe: "Aston Martin" },
    { numero: 27, nome: "Nico Hulkenberg", equipe: "Audi" },
    { numero: 5, nome: "Gabriel Bortoleto", equipe: "Audi" },
    { numero: 11, nome: "Sergio Pérez", equipe: "Cadillac" },
    { numero: 77, nome: "Valtteri Bottas", equipe: "Cadillac" },
    { numero: 16, nome: "Charles Leclerc", equipe: "Ferrari" },
    { numero: 44, nome: "Lewis Hamilton", equipe: "Ferrari" },
    { numero: 31, nome: "Esteban Ocon", equipe: "Haas" },
    { numero: 87, nome: "Oliver Bearman", equipe: "Haas" },
    { numero: 1, nome: "Lando Norris", equipe: "McLaren" },
    { numero: 81, nome: "Oscar Piastri", equipe: "McLaren" },
    { numero: 63, nome: "George Russell", equipe: "Mercedes" },
    { numero: 12, nome: "Kimi Antonelli", equipe: "Mercedes" },
    { numero: 22, nome: "Liam Lawson", equipe: "Racing Bulls" },
    { numero: 41, nome: "Arvid Lindblad", equipe: "Racing Bulls" },
    { numero: 3, nome: "Max Verstappen", equipe: "Red Bull Racing" },
    { numero: 6, nome: "Isack Hadjar", equipe: "Red Bull Racing" },
    { numero: 23, nome: "Alex Albon", equipe: "Williams" },
    { numero: 55, nome: "Carlos Sainz", equipe: "Williams" }
];

const caixa = document.querySelector(".pilotos");

caixa.innerHTML = pilotos.map(piloto => `
    <div class="piloto">
        <h2>${piloto.nome}</h2>
        <p>Número: ${piloto.numero}</p>
        <p>Equipe: ${piloto.equipe}</p>
    </div>
`).join("");