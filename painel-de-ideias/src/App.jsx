

import { useEffect, useState } from "react";
import "./App.css";

// Lista dos livros da biblioteca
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
    available: false,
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

const generos = ["Todos", "Fantasia"];

// Guarda as atividades feitas no site
const eventBus = {
  listeners: [],

  subscribe(callback) {
    this.listeners.push(callback);

    return () => {
      this.listeners = this.listeners.filter(
        (item) => item !== callback
      );
    };
  },

  emit(mensagem) {
    this.listeners.forEach((callback) => callback(mensagem));
  }
};

// Cabeçalho do site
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
        <span>Empréstimos ({total})</span>

        <button onClick={mudarTema}>
          {tema === "claro" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}

// Botões para escolher o gênero
function FilterBar({ generoAtivo, mudarGenero }) {
  return (
    <div className="filtros">
      {generos.map((genero) => (
        <button
          key={genero}
          className={generoAtivo === genero ? "ativo" : ""}
          onClick={() => mudarGenero(genero)}
          aria-pressed={generoAtivo === genero}
        >
          {genero}
        </button>
      ))}
    </div>
  );
}

// Mostra as informações de cada livro
function BookCard({ livro, emprestimos, emprestar }) {
  const [consultando, setConsultando] = useState(false);
  const [resultado, setResultado] = useState("");

  const { id, title, author, genre, pages, available, image } = livro;

  const jaEmprestado = emprestimos.some(
    (item) => item.id === id
  );

  // Verifica se o livro está disponível
  function consultar() {
    setConsultando(true);
    setResultado("");

    new Promise((resolve) => {
      setTimeout(() => resolve(available), 1200);
    }).then((disponivel) => {
      const mensagem = disponivel
        ? "Disponível para empréstimo!"
        : "Indisponível no momento.";

      setResultado(mensagem);
      setConsultando(false);

      eventBus.emit(`Consulta de ${title}: ${mensagem}`);
    });
  }

  return (
    <div className="card">
      <div className="capa">
        <img
          src={image}
          alt={`Capa de ${title}`}
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/300x450/f4dce8/9b6682?text=Capa+do+Livro";
          }}
        />
      </div>

      <div className="card-info">
        <span className="etiqueta">{genre}</span>

        <h3>{title}</h3>
        <p>{author}</p>
        <small>{pages} páginas</small>

        <button
          className="emprestar"
          disabled={!available || jaEmprestado}
          onClick={() => emprestar(livro)}
        >
          {jaEmprestado
            ? "Emprestado"
            : available
            ? "♡ Emprestar"
            : "Indisponível"}
        </button>

        <button
          className="consultar"
          disabled={consultando}
          onClick={consultar}
        >
          {consultando
            ? "Consultando..."
            : "Consultar disponibilidade"}
        </button>

        {resultado && (
          <p className="resultado">{resultado}</p>
        )}
      </div>
    </div>
  );
}

// Mostra os livros que foram emprestados
function LoanPanel({ emprestimos, devolver }) {
  return (
    <section className="painel">
      <h2>♡ Meus empréstimos</h2>

      {emprestimos.length === 0 ? (
        <p>Nenhum livro emprestado ainda.</p>
      ) : (
        emprestimos.map((livro) => (
          <div className="item" key={livro.id}>
            <span>{livro.title}</span>

            <button onClick={() => devolver(livro.id)}>
              Devolver
            </button>
          </div>
        ))
      )}
    </section>
  );
}

// Formulário para fazer uma reserva
function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function enviar(event) {
    event.preventDefault();

    const valor = email.trim();
    const arroba = valor.indexOf("@");

    if (
      !valor ||
      arroba <= 0 ||
      valor.indexOf(".", arroba) === -1
    ) {
      setErro("Digite seu e-mail para continuar.");
      setSucesso("");
      return;
    }

    setErro("");
    setSucesso("Reserva realizada com sucesso! ♡");
    setEmail("");

    eventBus.emit(`Reserva enviada: ${valor}`);
  }

  return (
    <section className="painel reserva">
      <h2>♡ Reservar um livro</h2>

      <p>Coloque seu e-mail para fazer uma reserva.</p>

      <form onSubmit={enviar}>
        <input
          type="text"
          placeholder="Seu e-mail..."
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErro("");
            setSucesso("");
          }}
        />

        {erro && <p className="erro">{erro}</p>}
        {sucesso && <p className="sucesso">{sucesso}</p>}

        <button type="submit">Fazer reserva</button>
      </form>
    </section>
  );
}

// Mostra as últimas atividades realizadas
function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const cancelar = eventBus.subscribe((mensagem) => {
      setAtividades((anteriores) => {
        return [mensagem, ...anteriores].slice(0, 5);
      });
    });

    return cancelar;
  }, []);

  return (
    <section className="painel atividades">
      <h2>♡ Atividades recentes</h2>

      {atividades.length === 0 ? (
        <p>Suas atividades aparecerão aqui.</p>
      ) : (
        atividades.map((atividade, index) => (
          <p className="atividade" key={index}>
            ♡ {atividade}
          </p>
        ))
      )}
    </section>
  );
}

// Rodapé do site
function Footer() {
  return (
    <footer>
      <h3>♡ Cantinho dos Livros</h3>

      <p>Funcionamento: segunda a sexta, das 8h às 18h.</p>

      <p>Feito com carinho para quem ama fantasia.</p>
    </footer>
  );
}

// Componente principal
export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [tema, setTema] = useState("claro");

  // Mostra os livros de acordo com o filtro escolhido
  const livrosFiltrados =
    generoAtivo === "Todos"
      ? livros
      : livros.filter((livro) => livro.genre === generoAtivo);

  // Adiciona um livro aos empréstimos
  function emprestar(livro) {
    if (!livro.available) return;

    setEmprestimos((anteriores) => {
      if (anteriores.some((item) => item.id === livro.id)) {
        return anteriores;
      }

      return [...anteriores, livro];
    });

    if (!emprestimos.some((item) => item.id === livro.id)) {
      eventBus.emit(`Livro emprestado: ${livro.title}`);
    }
  }

  // Retira o livro da lista de empréstimos
  function devolver(id) {
    const livro = emprestimos.find((item) => item.id === id);

    setEmprestimos((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );

    if (livro) {
      eventBus.emit(`Livro devolvido: ${livro.title}`);
    }
  }

  // Troca o gênero selecionado
  function mudarGenero(genero) {
    setGeneroAtivo(genero);

    eventBus.emit(`Filtro selecionado: ${genero}`);
  }

  // Alterna entre o tema claro e escuro
  function mudarTema() {
    setTema((anterior) =>
      anterior === "claro" ? "escuro" : "claro"
    );
  }

  return (
    <div className={`app ${tema === "escuro" ? "escuro" : ""}`}>

      <Header
        total={emprestimos.length}
        tema={tema}
        mudarTema={mudarTema}
      />

      <main className="container">

        <section className="banner">
          <p>♡ Bem-vindo ao nosso mundo mágico!</p>

          <h2>Entre em um mundo de fantasia.</h2>

          <p>Escolha seu próximo livro favorito.</p>
        </section>

        <section className="catalogo">
          <h2>Nossa coleção ♡</h2>

          <p>Livros cheios de magia, aventuras e mistérios.</p>

          <FilterBar
            generoAtivo={generoAtivo}
            mudarGenero={mudarGenero}
          />

          <div className="livros">
            {livrosFiltrados.map((livro) => (
              <BookCard
                key={livro.id}
                livro={livro}
                emprestimos={emprestimos}
                emprestar={emprestar}
              />
            ))}
          </div>
        </section>

        <div className="painel-geral">

          <LoanPanel
            emprestimos={emprestimos}
            devolver={devolver}
          />

          <ReservationForm />

        </div>

        <ActivityPanel />

      </main>

      <Footer />

    </div>
  );
}