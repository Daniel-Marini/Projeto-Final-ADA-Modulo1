class Autor {
  constructor(nome, nacionalidade) {
    this.nome = nome;
    this.nacionalidade = nacionalidade;
  }
}

class Livro {
  #anoPublicacao;
  #genero;

  constructor(id, titulo, autor, anoPublicacao, genero) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.#anoPublicacao = anoPublicacao;
    this.#genero = genero;
    this.disponivel = true;
  }

  get ano() {
    return this.#anoPublicacao;
  }
  get genero() {
    return this.#genero;
  }

  set ano(novoAno) {
    if (typeof novoAno !== "number" || novoAno > new Date().getFullYear()) {
      console.error("ERRO: Ano de publicação inválido.");
    } else {
      this.#anoPublicacao = novoAno;
    }
  }
}

class Usuario {
  constructor(nome, matricula) {
    this.nome = nome;
    this.matricula = matricula;
    this.historicoEmprestimos = [];
  }

  calcularMulta(diasAtraso) {
    return diasAtraso * 1.0;
  }
}

class UsuarioAluno extends Usuario {
  constructor(nome, matricula, curso) {
    super(nome, matricula);
    this.curso = curso;
  }

  calcularMulta(diasAtraso) {
    console.log("Aplicando regra de multa para Aluno...");
    return diasAtraso * 1.5;
  }
}

class UsuarioProfessor extends Usuario {
  constructor(nome, matricula, departamento) {
    super(nome, matricula);
    this.departamento = departamento;
  }

  calcularMulta(diasAtraso) {
    console.log("Aplicando regra de multa para Professor...");
    return diasAtraso * 2.0;
  }
}

class Biblioteca {
  constructor() {
    this.livros = [];
    this.autores = [];
    this.usuarios = [];
  }

  adicionarLivro(livro) {
    this.livros.push(livro);
  }

  adicionarUsuario(usuario) {
    this.usuarios.push(usuario);
  }

  editarTituloLivro(idLivro, novoTitulo) {
    const livro = this.livros.find((l) => l.id === idLivro);
    if (livro) {
      livro.titulo = novoTitulo;
      console.log(
        `Título do livro ID ${idLivro} alterado para "${novoTitulo}".`
      );
    } else {
      console.error("Livro não encontrado para edição.");
    }
  }

  excluirLivro(idLivro) {
    this.livros = this.livros.filter((l) => l.id !== idLivro);
    console.log(`Livro ID ${idLivro} foi excluído.`);
  }

  realizarEmprestimo(matriculaUsuario, idLivro) {
    const usuario = this.usuarios.find((u) => u.matricula === matriculaUsuario);
    const livro = this.livros.find((l) => l.id === idLivro);

    if (usuario && livro && livro.disponivel) {
      livro.disponivel = false;
      const emprestimo = {
        livroId: idLivro,
        data: new Date().toLocaleDateString("pt-BR"),
      };
      usuario.historicoEmprestimos.push(emprestimo);
      console.log(
        `Empréstimo realizado: "${livro.titulo}" para ${usuario.nome}.`
      );
    } else if (!livro) {
      console.error("Erro: Livro não encontrado.");
    } else if (!livro.disponivel) {
      console.error(`Erro: Livro "${livro.titulo}" indisponível.`);
    } else {
      console.error("Erro: Usuário não encontrado.");
    }
  }

  realizarDevolucao(idLivro) {
    const livro = this.livros.find((l) => l.id === idLivro);
    if (livro) {
      livro.disponivel = true;
      console.log(
        `Devolução realizada: "${livro.titulo}" está disponível novamente.`
      );
    } else {
      console.error("Livro não encontrado.");
    }
  }
}

console.log("--- INICIANDO SISTEMA DA BIBLIOTECA ---");
const biblioteca = new Biblioteca();
const autor = new Autor("Clarice Lispector", "Brasileira");
const livro = new Livro(1, "A Hora da Estrela", autor, 1977, "Romance");
const aluno = new UsuarioAluno("Carlos", "MAT2025-1", "Engenharia");
const professor = new UsuarioProfessor("Ana", "PROF2025-2", "Física");
biblioteca.adicionarLivro(livro);
biblioteca.adicionarUsuario(aluno);
biblioteca.adicionarUsuario(professor);
console.log("\n--- OPERAÇÕES ---");
biblioteca.realizarEmprestimo("MAT2025-1", 1);
biblioteca.realizarDevolucao(1);
biblioteca.realizarEmprestimo("PROF2025-2", 1);
console.log("\n--- HISTÓRICO DO ALUNO ---");
console.log(aluno.historicoEmprestimos);
console.log(
  "\n--- TESTANDO POLIMORFISMO (CÁLCULO DE MULTA PARA 10 DIAS DE ATRASO) ---"
);
console.log(`Multa para Aluno: R$ ${aluno.calcularMulta(10).toFixed(2)}`);
console.log(
  `Multa para Professor: R$ ${professor.calcularMulta(10).toFixed(2)}`
);
console.log("\n--- TESTANDO EDIÇÃO E EXCLUSÃO ---");
biblioteca.editarTituloLivro(1, "A Hora da Estrela (Edição Revisada)");
biblioteca.excluirLivro(1);
console.log(biblioteca.livros);
