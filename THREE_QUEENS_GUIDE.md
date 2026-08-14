# Implementação do Problema das 3 Rainhas

Guia prático para implementar o algoritmo de solução do **problema das 3 rainhas** utilizando o tabuleiro base.

## 🎯 O Problema das 3 Rainhas

O objetivo é colocar **exatamente 3 rainhas** em um tabuleiro 8×8 de forma que:
- Nenhuma rainha ataque outra
- Uma rainha ataca se estiver na mesma **linha**, **coluna** ou **diagonal**

## 📐 Soluções Conhecidas

Existem múltiplas soluções válidas. Exemplos:
- A1, C3, E5
- A1, D4, F6
- E.g., A1, C5, F7

## 💻 Implementação Passo a Passo

### Passo 1: Detectar Ataque Entre Rainhas

Primeiro, implemente a função que verifica se duas rainhas se atacam:

**Arquivo: `src/utils/board.ts` (modificar função existente)**

```typescript
/**
 * Verifica se duas rainhas se atacam
 */
export const doesQueenAttack = (queen1: Position, queen2: Position): boolean => {
  // Mesma linha
  if (queen1.row === queen2.row) return true
  
  // Mesma coluna
  if (queen1.column === queen2.column) return true
  
  // Mesma diagonal
  const rowDiff = Math.abs(queen1.row - queen2.row)
  const colDiff = Math.abs(queen1.column - queen2.column)
  if (rowDiff === colDiff) return true
  
  return false
}
```

### Passo 2: Validar Posição

Implemente validação para verificar se uma nova rainha pode ser adicionada:

**Arquivo: `src/utils/board.ts` (adicionar nova função)**

```typescript
/**
 * Verifica se uma nova rainha pode ser colocada nesta posição
 * sem atacar as rainhas já posicionadas
 */
export const canPlaceQueen = (positions: Position[], newPosition: Position): boolean => {
  const occupiedPositions = getOccupiedPositions(positions)
  
  for (const occupiedPos of occupiedPositions) {
    if (doesQueenAttack(newPosition, occupiedPos)) {
      return false
    }
  }
  
  return true
}
```

### Passo 3: Resolver o Problema

Implemente o algoritmo backtracking para encontrar soluções:

**Arquivo: `src/utils/board.ts` (adicionar nova função)**

```typescript
/**
 * Encontra todas as soluções para o problema das 3 rainhas
 * usando algoritmo de backtracking
 */
export const findThreeQueensSolutions = (positions: Position[]): Position[][] => {
  const solutions: Position[][] = []
  const emptyPositions = positions.filter(p => !p.hasQueen)
  
  const backtrack = (
    queens: Position[],
    startIndex: number
  ): void => {
    // Encontramos uma solução válida
    if (queens.length === 3) {
      solutions.push([...queens])
      return
    }
    
    // Tentar posições
    for (let i = startIndex; i < emptyPositions.length; i++) {
      const candidate = emptyPositions[i]
      
      // Verificar se pode colocar rainha aqui
      let canPlace = true
      for (const queen of queens) {
        if (doesQueenAttack(candidate, queen)) {
          canPlace = false
          break
        }
      }
      
      if (canPlace) {
        queens.push(candidate)
        backtrack(queens, i + 1)
        queens.pop()
      }
    }
  }
  
  backtrack([], 0)
  return solutions
}

/**
 * Verifica se uma configuração de posições é uma solução válida
 */
export const isValidSolution = (positions: Position[]): boolean => {
  const occupiedPositions = getOccupiedPositions(positions)
  
  // Deve ter exatamente 3 rainhas
  if (occupiedPositions.length !== 3) {
    return false
  }
  
  // Verificar se nenhuma rainha ataca outra
  for (let i = 0; i < occupiedPositions.length; i++) {
    for (let j = i + 1; j < occupiedPositions.length; j++) {
      if (doesQueenAttack(occupiedPositions[i], occupiedPositions[j])) {
        return false
      }
    }
  }
  
  return true
}
```

### Passo 4: Adicionar Interatividade

Modifique o componente Board para permitir adicionar/remover rainhas:

**Arquivo: `src/components/Board.tsx` (modificar)**

```typescript
import React, { useState, useMemo } from 'react'
import { Position } from '../types'
import { 
  generateBoard, 
  toggleQueen, 
  canPlaceQueen,
  isValidSolution,
  findThreeQueensSolutions 
} from '../utils'
import { Cell } from './Cell'
import '../styles/Board.css'

export const Board: React.FC = () => {
  const initialPositions = useMemo(() => generateBoard(), [])
  const [positions, setPositions] = useState<Position[]>(initialPositions)
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null)
  const [message, setMessage] = useState('')

  const handleCellClick = (position: Position) => {
    setSelectedPosition(position)
    
    if (position.hasQueen) {
      // Remover rainha
      const updatedPositions = positions.map(p =>
        p.id === position.id ? { ...p, hasQueen: false } : p
      )
      setPositions(updatedPositions)
      setMessage('Rainha removida')
    } else {
      // Verificar se pode adicionar rainha
      const occupiedCount = positions.filter(p => p.hasQueen).length
      
      if (occupiedCount >= 3) {
        setMessage('Máximo de 3 rainhas atingido')
        return
      }
      
      if (canPlaceQueen(positions, position)) {
        const updatedPositions = positions.map(p =>
          p.id === position.id ? { ...p, hasQueen: true } : p
        )
        setPositions(updatedPositions)
        setMessage('Rainha adicionada com sucesso')
        
        // Verificar se encontrou solução
        if (updatedPositions.filter(p => p.hasQueen).length === 3) {
          if (isValidSolution(updatedPositions)) {
            setMessage('✅ Solução válida encontrada!')
          } else {
            setMessage('❌ Configuração inválida (rainhas se atacam)')
          }
        }
      } else {
        setMessage('❌ Não é possível colocar rainha aqui (conflito)')
      }
    }
  }

  const handleAutoSolve = () => {
    const solutions = findThreeQueensSolutions(initialPositions)
    if (solutions.length > 0) {
      const firstSolution = solutions[0]
      const updatedPositions = positions.map(p => ({
        ...p,
        hasQueen: firstSolution.some(s => s.id === p.id)
      }))
      setPositions(updatedPositions)
      setMessage(`✅ Solução encontrada! Total de ${solutions.length} solução(ões)`)
    }
  }

  const handleReset = () => {
    setPositions(initialPositions)
    setMessage('Tabuleiro resetado')
  }

  return (
    <div className="board-wrapper">
      {/* ... código do tabuleiro ... */}
      
      <div className="info-section">
        <p>{message || 'Clique para adicionar/remover rainhas'}</p>
        <p>Rainhas posicionadas: {positions.filter(p => p.hasQueen).length}/3</p>
        
        <div className="button-group">
          <button onClick={handleAutoSolve}>Resolver</button>
          <button onClick={handleReset}>Resetar</button>
        </div>
      </div>
    </div>
  )
}
```

### Passo 5: Adicionar Estilos para Botões

**Arquivo: `src/App.css` (adicionar)**

```css
.button-group {
  display: flex;
  gap: 10px;
  margin-top: 10px;
  justify-content: center;
}

button {
  padding: 10px 20px;
  font-size: 14px;
  border: none;
  border-radius: 4px;
  background-color: #667eea;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #764ba2;
}

button:active {
  transform: scale(0.95);
}
```

## 🔍 Exemplo de Uso Manual

1. Abra a aplicação
2. Clique em células para posicionar rainhas
3. O sistema avisa se há conflito
4. Clique em "Resolver" para encontrar uma solução
5. Clique em "Resetar" para começar do zero

## 📊 Análise do Algoritmo

### Complexidade de Tempo
- Piior caso: O(8! / (8-3)!) ≈ O(336) iterações
- Média: O(C(64, 3)) onde C é combinação

### Estratégias de Otimização

1. **Poda Antecipada**: Verifique conflitos antes de explorar
2. **Memoização**: Cache resultados de combinações testadas
3. **Heurística**: Comece por posições com menos conflitos

## 🎓 Conceitos Educacionais

Este exercício demonstra:
- **Backtracking**: Algoritmo fundamental em IA
- **Validação de Restrições**: Verificação de conflitos
- **Busca em Espaço**: Exploração de possibilidades
- **Otimização**: Redução de iterações desnecessárias

## 💾 Salvando Soluções

**Adicione esta função para persistência:**

```typescript
/**
 * Salva a solução no localStorage
 */
export const saveSolution = (positions: Position[]): void => {
  const solution = positions
    .filter(p => p.hasQueen)
    .map(p => p.coordinate)
  localStorage.setItem('lastSolution', JSON.stringify(solution))
}

/**
 * Carrega a última solução salva
 */
export const loadSolution = (): string[] => {
  const saved = localStorage.getItem('lastSolution')
  return saved ? JSON.parse(saved) : []
}
```

## 🚀 Próximos Desafios

1. **N-Rainhas**: Generalize para N rainhas qualquer
2. **Visualização Animada**: Mostre passo a passo a busca
3. **Comparação de Algoritmos**: Backtracking vs Algoritmos Genéticos
4. **Análise de Complexidade**: Gere gráficos de performance
5. **Resolver em Tempo Real**: Streaming de soluções

