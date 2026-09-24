# Exemplos de Testes Unitários

Exemplos de como testar a aplicação usando Jest e React Testing Library.

## 📦 Instalação de Dependências

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest @types/jest
```

## 🧪 Testes Utilitários

**Arquivo: `src/utils/board.test.ts`**

```typescript
import {
  generateBoard,
  getPosition,
  toggleQueen,
  doesQueenAttack,
  getRowPositions,
  getColumnPositions,
  getOccupiedPositions
} from './board'
import { Position } from '../types'

describe('Board Utilities', () => {
  describe('generateBoard', () => {
    test('deve gerar 64 posições', () => {
      const board = generateBoard()
      expect(board).toHaveLength(64)
    })

    test('deve ter coordenadas únicas', () => {
      const board = generateBoard()
      const coordinates = board.map(p => p.coordinate)
      const uniqueCoordinates = new Set(coordinates)
      expect(uniqueCoordinates.size).toBe(64)
    })

    test('primeira posição deve ser A8', () => {
      const board = generateBoard()
      expect(board[0].coordinate).toBe('A8')
    })

    test('última posição deve ser H1', () => {
      const board = generateBoard()
      expect(board[63].coordinate).toBe('H1')
    })

    test('nenhuma posição deve ter rainha inicialmente', () => {
      const board = generateBoard()
      board.forEach(pos => {
        expect(pos.hasQueen).toBe(false)
      })
    })
  })

  describe('getPosition', () => {
    test('deve encontrar posição válida', () => {
      const board = generateBoard()
      const position = getPosition(board, 'A1')
      expect(position).toBeDefined()
      expect(position?.coordinate).toBe('A1')
    })

    test('deve retornar undefined para posição inválida', () => {
      const board = generateBoard()
      const position = getPosition(board, 'Z9')
      expect(position).toBeUndefined()
    })
  })

  describe('toggleQueen', () => {
    test('deve adicionar rainha em posição vazia', () => {
      const position: Position = {
        id: 'A1',
        row: 1,
        column: 1,
        coordinate: 'A1',
        hasQueen: false
      }
      const updated = toggleQueen(position)
      expect(updated.hasQueen).toBe(true)
    })

    test('deve remover rainha de posição ocupada', () => {
      const position: Position = {
        id: 'A1',
        row: 1,
        column: 1,
        coordinate: 'A1',
        hasQueen: true
      }
      const updated = toggleQueen(position)
      expect(updated.hasQueen).toBe(false)
    })
  })

  describe('doesQueenAttack', () => {
    test('deve detectar ataque na mesma linha', () => {
      const queen1: Position = { id: 'A1', row: 1, column: 1, coordinate: 'A1', hasQueen: true }
      const queen2: Position = { id: 'D1', row: 1, column: 4, coordinate: 'D1', hasQueen: true }
      expect(doesQueenAttack(queen1, queen2)).toBe(true)
    })

    test('deve detectar ataque na mesma coluna', () => {
      const queen1: Position = { id: 'A1', row: 1, column: 1, coordinate: 'A1', hasQueen: true }
      const queen2: Position = { id: 'A5', row: 5, column: 1, coordinate: 'A5', hasQueen: true }
      expect(doesQueenAttack(queen1, queen2)).toBe(true)
    })

    test('deve detectar ataque na diagonal', () => {
      const queen1: Position = { id: 'A1', row: 1, column: 1, coordinate: 'A1', hasQueen: true }
      const queen2: Position = { id: 'D4', row: 4, column: 4, coordinate: 'D4', hasQueen: true }
      expect(doesQueenAttack(queen1, queen2)).toBe(true)
    })

    test('não deve detectar ataque em posição segura', () => {
      const queen1: Position = { id: 'A1', row: 1, column: 1, coordinate: 'A1', hasQueen: true }
      const queen2: Position = { id: 'C3', row: 3, column: 3, coordinate: 'C3', hasQueen: true }
      expect(doesQueenAttack(queen1, queen2)).toBe(false)
    })
  })

  describe('getRowPositions', () => {
    test('deve retornar 8 posições para uma linha', () => {
      const board = generateBoard()
      const row1 = getRowPositions(board, 1)
      expect(row1).toHaveLength(8)
    })

    test('todas as posições devem ter row = 1', () => {
      const board = generateBoard()
      const row1 = getRowPositions(board, 1)
      row1.forEach(pos => {
        expect(pos.row).toBe(1)
      })
    })
  })

  describe('getColumnPositions', () => {
    test('deve retornar 8 posições para uma coluna', () => {
      const board = generateBoard()
      const columnA = getColumnPositions(board, 1)
      expect(columnA).toHaveLength(8)
    })

    test('todas as posições devem ter column = 1', () => {
      const board = generateBoard()
      const columnA = getColumnPositions(board, 1)
      columnA.forEach(pos => {
        expect(pos.column).toBe(1)
      })
    })
  })

  describe('getOccupiedPositions', () => {
    test('deve retornar array vazio quando nenhuma rainha posicionada', () => {
      const board = generateBoard()
      const occupied = getOccupiedPositions(board)
      expect(occupied).toHaveLength(0)
    })

    test('deve retornar posições com rainhas', () => {
      const board = generateBoard()
      const updated = board.map(p => 
        p.coordinate === 'A1' || p.coordinate === 'D4' 
          ? { ...p, hasQueen: true } 
          : p
      )
      const occupied = getOccupiedPositions(updated)
      expect(occupied).toHaveLength(2)
    })
  })
})
```

## 🧪 Testes de Componentes

**Arquivo: `src/components/Board.test.tsx`**

```typescript
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { Board } from './Board'

describe('Board Component', () => {
  test('deve renderizar tabuleiro sem erros', () => {
    render(<Board />)
    const board = screen.getByRole('generic', { hidden: false })
    expect(board).toBeInTheDocument()
  })

  test('deve exibir 64 células', () => {
    render(<Board />)
    const cells = screen.getAllByRole('button', { name: /Position/ })
    expect(cells).toHaveLength(64)
  })

  test('deve mostrar mensagem inicial', () => {
    render(<Board />)
    expect(screen.getByText(/Clique em uma posição/i)).toBeInTheDocument()
  })

  test('deve atualizar posição selecionada ao clicar', () => {
    render(<Board />)
    const cellA1 = screen.getByRole('button', { name: /Position A1/ })
    fireEvent.click(cellA1)
    expect(screen.getByText(/Posição selecionada: A1/i)).toBeInTheDocument()
  })

  test('deve destacar célula selecionada', () => {
    const { container } = render(<Board />)
    const cellA1 = screen.getByRole('button', { name: /Position A1/ })
    fireEvent.click(cellA1)
    
    const selectedCell = container.querySelector('.cell.selected')
    expect(selectedCell).toBeInTheDocument()
  })

  test('deve atualizar seleção ao clicar em nova célula', () => {
    render(<Board />)
    const cellA1 = screen.getByRole('button', { name: /Position A1/ })
    const cellH8 = screen.getByRole('button', { name: /Position H8/ })
    
    fireEvent.click(cellA1)
    expect(screen.getByText(/Posição selecionada: A1/i)).toBeInTheDocument()
    
    fireEvent.click(cellH8)
    expect(screen.getByText(/Posição selecionada: H8/i)).toBeInTheDocument()
  })
})
```

## 🧪 Testes de Integração

**Arquivo: `src/__tests__/integration.test.ts`**

```typescript
import { 
  generateBoard, 
  toggleQueen, 
  doesQueenAttack,
  getOccupiedPositions,
  canPlaceQueen 
} from '../utils/board'

describe('Integration Tests', () => {
  test('deve posicionar 3 rainhas sem conflitos', () => {
    const board = generateBoard()
    
    // Posições conhecidas válidas
    const positions = ['A1', 'C3', 'E5']
    
    const updated = board.map(p => ({
      ...p,
      hasQueen: positions.includes(p.coordinate)
    }))
    
    const occupied = getOccupiedPositions(updated)
    expect(occupied).toHaveLength(3)
    
    // Verificar se nenhuma rainha ataca outra
    for (let i = 0; i < occupied.length; i++) {
      for (let j = i + 1; j < occupied.length; j++) {
        expect(doesQueenAttack(occupied[i], occupied[j])).toBe(false)
      }
    }
  })

  test('deve detectar conflito quando há rainhas se atacando', () => {
    const board = generateBoard()
    
    // Posições que se atacam
    const positions = ['A1', 'A2', 'B3']
    
    const updated = board.map(p => ({
      ...p,
      hasQueen: positions.includes(p.coordinate)
    }))
    
    const occupied = getOccupiedPositions(updated)
    
    // A1 e A2 estão na mesma coluna (conflito)
    expect(doesQueenAttack(occupied[0], occupied[1])).toBe(true)
  })
})
```

## 📝 Configuração do Jest

**Arquivo: `jest.config.js`**

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts']
}
```

**Arquivo: `src/setupTests.ts`**

```typescript
import '@testing-library/jest-dom'
```

## ▶️ Executando Testes

```bash
# Rodar todos os testes
npm test

# Rodar com cobertura
npm test -- --coverage

# Modo watch
npm test -- --watch

# Teste específico
npm test -- Board.test.tsx
```

## 📊 Cobertura de Testes

Objetivo: > 80% de cobertura

```bash
npm test -- --coverage --watchAll=false
```

Verificar relatório em `coverage/lcov-report/index.html`

## 🎯 Checklist de Testes

- [ ] Todos os utilitários têm testes
- [ ] Todos os componentes têm testes
- [ ] Testes de integração cobrem fluxos principais
- [ ] Cobertura > 80%
- [ ] Todos os testes passam
- [ ] Testes rodam em < 5s

## 💡 Boas Práticas

1. **Teste Comportamento**: Não implemente detalhes
2. **Use Describe Blocks**: Organize testes logicamente
3. **Nomes Descritivos**: Deixe claro o que está sendo testado
4. **Dados de Teste**: Use fixtures para dados comuns
5. **Isolamento**: Cada teste deve ser independente

