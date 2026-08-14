# Tabuleiro de Rainhas

Aplicação web em React + TypeScript para posicionar rainhas em um tabuleiro de xadrez e visualizar conflitos automaticamente.

## Como usar

1. Abra o terminal na pasta do projeto.
2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação em modo de desenvolvimento:

```bash
npm run dev -- --host 0.0.0.0
```

4. Acesse no navegador a URL informada pelo Vite, normalmente:

```text
http://localhost:5173/
```

## Funcionalidades

- Clique em qualquer casa para inserir ou remover uma rainha.
- O tabuleiro mostra visualmente as casas que estão em conflito.
- Conflitos são detectados quando duas rainhas ficam na mesma linha, coluna ou diagonal.
- Há um botão para limpar todo o tabuleiro.
- A interface também informa os conflitos encontrados e suas descrições.

## Como interagir

- Clique em uma casa vazia para adicionar uma rainha.
- Clique em uma casa com rainha para removê-la.
- Quando duas rainhas se atacam, as casas envolvidas recebem destaque visual em vermelho com animação.

## Compilar para produção

```bash
npm run build
```

## Observação

Este projeto utiliza Vite e React para renderizar o tabuleiro de forma simples e interativa.
