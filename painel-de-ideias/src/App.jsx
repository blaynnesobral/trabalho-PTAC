
import { useEffect, useState } from "react";
import "./App.css";

// Aqui ficam os livros que coloquei na minha biblioteca
const livros = [
  {
    id: 1,
    title: "Fabricante de Lágrimas",
    author: "Erin Doom",
    genre: "Fantasia",
    pages: 640,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJwmnHDeJNcOi5CnA7kuApzK2glDhv3fRslyBdIbwxag&s=10"
  },
  {
    id: 2,
    title: "A Rainha do Nada",
    author: "Holly Black",
    genre: "Fantasia",
    pages: 308,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYZQIMT5nyLV4KOghYMb5HsYqC2l4LvKmmR-O6T6Eyqg&s=10"
  },
  {
    id: 3,
    title: "Despertar da Lua Caída",
    author: "Sarah A. Parker",
    genre: "Fantasia",
    pages: 500,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9t8giq12ysqiWV_s2FB5Y5YJh32BM4j2Ijq8S2l4HSg&s=10"
  },
  {
    id: 4,
    title: "A Guardiã de Pedra",
    author: "Autoria a confirmar",
    genre: "Fantasia",
    pages: 320,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe4Ql_h-PLMyu8D81eIB8LS344pgWNu7DBIKSkczNCYQ&s"
  },
  {
    id: 5,
    title: "A Princesa das Cinzas",
    author: "Laura Sebastian",
    genre: "Fantasia",
    pages: 336,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7cZ6cUCqVaSXehHABCmVdPKOzoYgGRbdo_LCcAWsFNQ&s=10"
  },
  {
    id: 6,
    title: "Duas Rainhas Bruxas",
    author: "J.R.R. Tolkien",
    genre: "Fantasia",
    pages: 424,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYuqBY-PY7mftFrqNnkrsIdj3xxd-QB5iTIFbPCzgLfw&s"
  },
  {
    id: 7,
    title: "Harry Potter e a Pedra Filosofal",
    author: "J.K. Rowling",
    genre: "Fantasia",
    pages: 264,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVhurgbxbMcCOi0CUFwqzZQR7xBy2iWB6mIkU4BFp5hQ&s=10"
  },
  {
    id: 8,
    title: "Diários de um Vampiro",
    author: "L. J. Smith",
    genre: "Fantasia",
    pages: 320,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZJMzyXjO0W-qKOtB7pifX0I_uuT4m5G1tPQ8vR3Baww&s=10"
  },
  {
    id: 9,
    title: "Quarta Asa",
    author: "Rebecca Yarros",
    genre: "Fantasia",
    pages: 544,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZpcJYEdqepx2DQiIughCZ9E4rZLgT1rBeTCPQc5MEAw&s=10"
  },
  {
    id: 10,
    title: "A Garota que Roubou a Lua",
    author: "Kelly Barnhill",
    genre: "Fantasia",
    pages: 400,
    available: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9xcbqc5hu_BbSrtOfhaZQdOkhdzDTbW02C_fE75LqnQ&s"
  }
];

// Esses são os gêneros que aparecem na hora de filtrar os livros
const generos = ["Todos", "Fantasia"];

// Usei esse sistema para avisar quando acontece alguma atividade
const eventBus = {
  listeners: [],

  // Guarda as funções que vão receber os avisos
  subscribe(callback) {
    this.listeners.push(callback);

    // Quando não precisar mais receber avisos, remove a função
    return () => {
      this.listeners = this.listeners.filter(
        (item) => item !== callback
      );
    };
  },

  // Avisa todas as funções quando acontece alguma coisa
  emit(mensagem) {
    this.listeners.forEach((callback) => callback(mensagem));
  }
};

// Essa parte mostra o nome da biblioteca e os botões do cabeçalho
function Header({ total, tema, mudarTema }) {
  return (
    <header className="header">
      <div>
        <h1>♡ Cantinho dos Livros</h1>

        <p className="subtitulo">
          Um mundo cheio de magia e fantasia
        </p>
      </div>

      <div className="header-direita">
        {/* Mostra quantos empréstimos foram feitos */}
        <span>Empréstimos ({total})</span>

        {/* Botão para trocar entre o tema claro e escuro */}
        <button onClick={mudarTema}>
          {tema === "claro" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}