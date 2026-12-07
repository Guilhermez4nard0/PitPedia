const pilotos = [
    { numero: 10, nome: "Pierre Gasly", equipe: "Alpine", classeEquipe: "alpine" },
    { numero: 43, nome: "Franco Colapinto", equipe: "Alpine", classeEquipe: "alpine" },
    { numero: 14, nome: "Fernando Alonso", equipe: "Aston Martin", classeEquipe: "aston-martin" },
    { numero: 18, nome: "Lance Stroll", equipe: "Aston Martin", classeEquipe: "aston-martin" },
    { numero: 27, nome: "Nico Hulkenberg", equipe: "Audi", classeEquipe: "audi" },
    { numero: 5, nome: "Gabriel Bortoleto", equipe: "Audi", classeEquipe: "audi" },
    { numero: 11, nome: "Sergio Pérez", equipe: "Cadillac", classeEquipe: "cadillac" },
    { numero: 77, nome: "Valtteri Bottas", equipe: "Cadillac", classeEquipe: "cadillac" },
    { numero: 16, nome: "Charles Leclerc", equipe: "Ferrari", classeEquipe: "ferrari" },
    { numero: 44, nome: "Lewis Hamilton", equipe: "Ferrari", classeEquipe: "ferrari" },
    { numero: 31, nome: "Esteban Ocon", equipe: "Haas", classeEquipe: "haas" },
    { numero: 87, nome: "Oliver Bearman", equipe: "Haas", classeEquipe: "haas" },
    { numero: 1, nome: "Lando Norris", equipe: "McLaren", classeEquipe: "mclaren" },
    { numero: 81, nome: "Oscar Piastri", equipe: "McLaren", classeEquipe: "mclaren" },
    { numero: 63, nome: "George Russell", equipe: "Mercedes", classeEquipe: "mercedes" },
    { numero: 12, nome: "Kimi Antonelli", equipe: "Mercedes", classeEquipe: "mercedes" },
    { numero: 22, nome: "Liam Lawson", equipe: "Racing Bulls", classeEquipe: "racing-bulls" },
    { numero: 41, nome: "Arvid Lindblad", equipe: "Racing Bulls", classeEquipe: "racing-bulls" },
    { numero: 3, nome: "Max Verstappen", equipe: "Red Bull Racing", classeEquipe: "red-bull" },
    { numero: 6, nome: "Isack Hadjar", equipe: "Red Bull Racing", classeEquipe: "red-bull" },
    { numero: 23, nome: "Alex Albon", equipe: "Williams", classeEquipe: "williams" },
    { numero: 55, nome: "Carlos Sainz", equipe: "Williams", classeEquipe: "williams" }
];

const caixa = document.querySelector(".pilotos");

caixa.innerHTML = pilotos.map(piloto => `
    <div class="piloto ${piloto.classeEquipe}">
        <h2>${piloto.nome}</h2>
        <p>Número: ${piloto.numero}</p>
        <p>Equipe: ${piloto.equipe}</p>
    </div>
`).join("");