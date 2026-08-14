# Guia de Refatoração para Estrutura Modular

Este guia descreve como refatorar o código atual (tudo em `App.tsx`) para uma estrutura modular organizada.

## 📋 Visão Geral

A refatoração separará:
- **Tipos** em `src/types/`
- **Utilitários** em `src/utils/`
- **Componentes** em `src/components/`
- **Estilos** em `src/styles/`

## 🔄 Passo a Passo

### Passo 1: Criar a Estrutura de Diretórios

```bash
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/components
mkdir -p src/styles
```

### Passo 2: Extrair Tipos

**Arquivo: `src/types/index.ts`**

```typescript
// Type definitions for chess board positions
export interface Position {
  id: string
  row: number
  column: number
  coordinate: string
  hasQueen: boolean
}

// Board state interface
export interface BoardState {
  positions: Position[]
  selectedPosition: Position | null
}

// Type for column letters
export type ColumnLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H'
```

### Passo 3: Extrair Utilitários

**Arquivo: `src/utils/board.ts`**

Copie todas as funções começando com `generateBoard` até `getDiagonalPositions` para este arquivo.

**Arquivo: `src/utils/index.ts`**

```typescript
export * from './board'
```

### Passo 4: Criar Componentes

**Arquivo: `src/components/Cell.tsx`**

```typescript
import React from 'react'
import { Position } from '../types'

interface CellProps {
  position: Position
  isSelected: boolean
  onClick: (position: Position) => void
}

export const Cell: React.FC<CellProps> = ({ position, isSelected, onClick }) => {
  const isBlackCell = (position.row + position.column) % 2 === 0

  return (
    <div
      className={`cell ${isBlackCell ? 'black' : 'white'} ${isSelected ? 'selected' : ''}`}
      onClick={() => onClick(position)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick(position)
        }
      }}
      aria-label={`Position ${position.coordinate}`}
    >
      {position.hasQueen && <span className="queen">♛</span>}
    </div>
  )
}
```

**Arquivo: `src/components/Board.tsx`**

```typescript
import React, { useState, useMemo } from 'react'
import { Position } from '../types'
import { generateBoard } from '../utils'
import { Cell } from './Cell'
import '../styles/Board.css'

export const Board: React.FC = () => {
  const positions = useMemo(() => generateBoard(), [])
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null)

  const handleCellClick = (position: Position) => {
    setSelectedPosition(position)
  }

  return (
    <div className="board-wrapper">
      <div className="coordinates-container">
        <div className="corner"></div>
        <div className="columns-labels">
          {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((col) => (
            <div key={`col-${col}`} className="label">
              {col}
            </div>
          ))}
        </div>
      </div>

      <div className="board-container">
        <div className="rows-labels">
          {[8, 7, 6, 5, 4, 3, 2, 1].map((row) => (
            <div key={`row-${row}`} className="label">
              {row}
            </div>
          ))}
        </div>

        <div className="board-grid">
          {positions.map((position) => (
            <Cell
              key={position.id}
              position={position}
              isSelected={selectedPosition?.id === position.id}
              onClick={handleCellClick}
            />
          ))}
        </div>
      </div>

      <div className="info-section">
        {selectedPosition ? (
          <p>
            <strong>Posição selecionada:</strong> {selectedPosition.coordinate}
          </p>
        ) : (
          <p>
            <strong>Clique em uma posição</strong>
          </p>
        )}
      </div>
    </div>
  )
}
```

**Arquivo: `src/components/index.ts`**

```typescript
export { Board } from './Board'
export { Cell } from './Cell'
```

### Passo 5: Organizar Estilos

Mova os estilos CSS para arquivos separados:

- `src/styles/Board.css` - Estilos do tabuleiro
- `src/styles/Cell.css` - Estilos das células
- `src/styles/Coordinates.css` - Estilos das coordenadas

### Passo 6: Simplificar App.tsx

**Arquivo: `src/App.tsx`**

```typescript
import React from 'react'
import { Board } from './components'
import './App.css'

function App() {
  return (
    <>
      <Board />
    </>
  )
}

export default App
```

## ✅ Checklist de Verificação

- [ ] Todos os tipos estão em `src/types/index.ts`
- [ ] Todas as funções utilitárias estão em `src/utils/board.ts`
- [ ] Componentes Cell e Board estão em `src/components/`
- [ ] Estilos CSS estão organizados em `src/styles/`
- [ ] `App.tsx` importa apenas do `components/`
- [ ] Nenhum erro de import ao executar `npm run dev`
- [ ] Tabuleiro funciona normalmente após refatoração

## 🔗 Estrutura de Imports

Após a refatoração, os imports seguirão este padrão:

```typescript
// Em componentes
import { Position } from '../types'
import { generateBoard, getPosition } from '../utils'

// Em App.tsx
import { Board } from './components'
```

## 🎯 Benefícios da Refatoração

1. **Mantenibilidade**: Cada arquivo tem uma responsabilidade clara
2. **Escalabilidade**: Fácil adicionar novos componentes e funções
3. **Testabilidade**: Cada módulo pode ser testado independentemente
4. **Reutilização**: Componentes e utilitários podem ser importados em outros arquivos
5. **Organização**: Estrutura clara e fácil de navegar

## 💡 Próximos Passos

Após completar a refatoração, você pode:

1. Adicionar testes unitários com Jest
2. Criar componentes reutilizáveis para controls de rainha
3. Implementar o algoritmo de resolução das 3 rainhas
4. Adicionar visualização animada do algoritmo
5. Criar um painel de controle interativo

## 🚨 Troubleshooting

Se encontrar erros de import após refatoração:

1. Verifique se os nomes dos arquivos estão corretos
2. Certifique-se de que está usando `export` corretamente
3. Limpe o cache do Vite: Delete `node_modules/.vite`
4. Reinicie o servidor de desenvolvimento

