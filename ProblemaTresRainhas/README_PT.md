# Tabuleiro de Xadrez - Problema das 3 Rainhas

Uma aplicação web interativa criada com **TypeScript**, **React** e **Vite** para visualizar um tabuleiro de xadrez 8×8 e servir como base para a implementação do **problema das 3 rainhas**.

## 📋 Características

- ✅ Tabuleiro 8×8 gerado dinamicamente (sem criar 64 elementos manualmente)
- ✅ Coordenadas padrão de xadrez (A-H nas colunas, 1-8 nas linhas)
- ✅ Cores alternadas (padrão de xadrez)
- ✅ Interatividade: clique em qualquer posição para selecioná-la
- ✅ Exibição da coordenada selecionada
- ✅ Tipagem forte com TypeScript
- ✅ Código organizado e preparado para futuras expansões
- ✅ Estrutura modular e reutilizável

## 🚀 Como Executar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

A aplicação abrirá em `http://localhost:5173/`

### Build para Produção

```bash
npm run build
```

### Preview do Build

```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
src/
├── App.tsx          # Componente principal com toda a lógica
├── App.css          # Estilos do tabuleiro
├── index.css        # Estilos globais
├── main.tsx         # Entrada da aplicação
└── vite-env.d.ts    # Declarações de tipo do Vite
```

**Nota:** O código atual está consolidado em `App.tsx` para facilitar o aprendizado. Para futuros desenvolvimentos, a estrutura recomendada é:

```
src/
├── components/
│   ├── Board.tsx    # Componente do tabuleiro
│   ├── Cell.tsx     # Componente de célula individual
│   └── index.ts     # Exports dos componentes
│
├── types/
│   └── index.ts     # Definições de tipos (Position, BoardState, etc)
│
├── utils/
│   ├── board.ts     # Funções utilitárias para manipular o tabuleiro
│   └── index.ts     # Exports dos utilitários
│
├── styles/
│   ├── Board.css    # Estilos do tabuleiro
│   ├── Cell.css     # Estilos das células
│   └── Coordinates.css  # Estilos das coordenadas
│
├── App.tsx          # Componente raiz
├── App.css          # Estilos globais
├── index.css        # Estilos base
└── main.tsx         # Entrada da aplicação
```

## 🎮 Como Usar

1. A aplicação abre automaticamente com o tabuleiro visível
2. Clique em qualquer célula do tabuleiro para selecioná-la
3. A coordenada da célula selecionada aparece na seção de informações abaixo do tabuleiro
4. A célula selecionada é destacada com uma borda azul

## 📐 Estrutura de Dados

### Interface Position

```typescript
interface Position {
  id: string                // ID único (ex: "A1", "H8")
  row: number               // Linha (1-8)
  column: number            // Coluna (1-8)
  coordinate: string        // Coordenada legível (ex: "A1")
  hasQueen: boolean         // Indica se há rainha nesta posição
}
```

## 🛠️ Funções Utilitárias Disponíveis

### `generateBoard(): Position[]`
Gera dinamicamente todas as 64 posições do tabuleiro.

### `getPosition(positions, coordinate): Position | undefined`
Obtém uma posição específica pelo seu ID/coordenada.

### `toggleQueen(position): Position`
Alterna o estado de rainha em uma posição (preparado para o algoritmo das 3 rainhas).

### `isValidPosition(position): boolean`
Verifica se uma posição é válida para colocar uma rainha (será expandido).

### `getOccupiedPositions(positions): Position[]`
Identifica quais posições estão ocupadas por rainhas.

### `doesQueenAttack(queen1, queen2): boolean`
Verifica se duas rainhas se atacam (será expandido para detectar ataques).

### `getRowPositions(positions, row): Position[]`
Obtém todas as posições de uma linha.

### `getColumnPositions(positions, column): Position[]`
Obtém todas as posições de uma coluna.

### `getDiagonalPositions(positions, row, column): Position[]`
Obtém todas as posições de uma diagonal.

## 🎨 Estilo Visual

- **Fundo**: Gradiente roxo (#667eea → #764ba2)
- **Células brancas**: #f0d9b5
- **Células pretas**: #b58863
- **Célula selecionada**: Borda azul (#4a90e2) com sombra
- **Rainha**: Símbolo ♛ em vermelho (#e74c3c)

## 📦 Tecnologias Utilizadas

- **React 18**: Biblioteca UI
- **TypeScript**: Tipagem estática
- **Vite**: Build tool e dev server
- **CSS 3**: Estilos modernos com Grid e Flexbox
- **Oxlint**: Linter integrado

## 🚧 Próximas Etapas

O código está preparado para adicionar facilmente:

1. **Posicionamento de rainhas**: Use `toggleQueen()` para adicionar/remover rainhas
2. **Validação de ataques**: Implemente a lógica em `doesQueenAttack()`
3. **Algoritmo das 3 rainhas**: Detecte posições conflitantes
4. **Visualização passo a passo**: Mostre como o algoritmo funciona
5. **Interface de controle**: Botões para adicionar/remover rainhas

## 📝 Exemplo de Uso Futuro

```typescript
// Adicionar rainha a uma posição
const position = getPosition(positions, "A1");
if (position) {
  const updatedPosition = toggleQueen(position);
  // Atualizar estado
}

// Verificar posições válidas
const occupied = getOccupiedPositions(positions);
const isValid = isValidPosition(somePosition);
```

## 🎓 Fins Acadêmicos

Este projeto foi desenvolvido para fins educacionais, com foco em:
- Estrutura modular e reutilizável
- Separação clara entre lógica e apresentação
- Tipagem forte com TypeScript
- Código limpo e bem documentado
- Preparação para algoritmos complexos

## 📄 Licença

Projeto acadêmico livre para uso e modificação.

## 👨‍💻 Autor

Desenvolvido como base para o estudo do problema das 3 rainhas em inteligência artificial.
