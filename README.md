# Sistema de Gestão de Biblioteca em JavaScript (POO)

## 1. Objetivo do Projeto

Este projeto é uma simulação de um sistema de gerenciamento de biblioteca, desenvolvido em JavaScript puro com foco nos princípios da Programação Orientada a Objetos (POO). O objetivo é aplicar conceitos como classes, herança, encapsulamento e polimorfismo para criar um sistema coeso e funcional que permite o cadastro de livros, autores e usuários, além de gerenciar operações de empréstimo и devolução.

## 2. Como Rodar o Sistema

O sistema foi projetado para ser simples e não requer um servidor ou dependências complexas.

1.  Clone este repositório para a sua máquina local.
2.  Crie um arquivo `index.html` básico que inclua o script `biblioteca.js`. Exemplo:
    ```html
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <title>Sistema da Biblioteca</title>
    </head>
    <body>
        <h1>Sistema da Biblioteca</h1>
        <p>Abra o console do navegador (F12) para ver a execução do sistema.</p>
        <script src="biblioteca.js"></script>
    </body>
    </html>
    ```
3.  Abra o arquivo `index.html` em qualquer navegador web moderno (Chrome, Firefox, etc.).
4.  Abra as **Ferramentas de Desenvolvedor** (geralmente com a tecla **F12**) e vá para a aba **Console**. Toda a simulação e os resultados das operações serão exibidos lá.

## 3. Estrutura das Classes

O sistema é modelado com as seguintes classes:

* **`Autor`**: Representa um autor com os atributos `nome` e `nacionalidade`.
* **`Livro`**: Representa um livro com `id`, `titulo`, `autor` (objeto), `disponivel`. Utiliza encapsulamento para os atributos `anoPublicacao` e `genero`, acessíveis via getters e setters.
* **`Usuario`**: Classe base para os usuários da biblioteca. Contém `nome`, `matricula` e um `historicoEmprestimos`. Possui um método `calcularMulta` que será sobrescrito.
* **`UsuarioAluno` e `UsuarioProfessor`**: Classes que herdam de `Usuario`, adicionando atributos específicos (`curso` e `departamento`, respectivamente). Elas demonstram polimorfismo ao sobrescrever o método `calcularMulta` com regras de negócio diferentes.
* **`Biblioteca`**: A classe principal que gerencia os arrays de `livros`, `autores` e `usuarios`. Contém todos os métodos para as operações do sistema, como `adicionarLivro`, `realizarEmprestimo` e `realizarDevolucao`.

## 4. Diagrama UML Simplificado

(Aqui você pode inserir a imagem do seu diagrama UML, ex: `![Diagrama UML](caminho/para/imagem.png)`)

**Descrição Textual do Diagrama:**
* A classe `Biblioteca` tem uma relação de agregação com as classes `Livro`, `Autor` e `Usuario` (uma biblioteca "tem" muitos livros, autores e usuários).
* A classe `Livro` tem uma associação com a classe `Autor` (um livro "tem um" autor).
* As classes `UsuarioAluno` e `UsuarioProfessor` têm uma relação de herança com a classe `Usuario` (um aluno "é um" tipo de usuário).
