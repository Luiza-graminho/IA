# 💡 Exemplos Práticos de Uso

Exemplos de código mostrando como usar o projeto em diferentes cenários.

---

## 📝 Exemplo 1: Posicionar Rainhas Manualmente

### Objetivo
Permitir que o usuário clique para adicionar/remover rainhas do tabuleiro.

### Código
```typescript
// Em src/App.tsx (modificar handleCellClick)

const handleCellClick = (position: Position) => {
  setSelectedPosition(position)
  
  // Toggle rainha
  const updatedPositions = positions.map(p =>
    p.id === position.id 
      ? { ...p, hasQueen: !p.hasQueen }
      : p
  )
  setPositions(updatedPositions)
  
  // Feedback
  if (updatedPositions.find(p => p.id === position.id)?.hasQueen) {
    console.log(`✅ Rainha adicionada em ${position.coordinate}`)
  } else {
    console.log(`❌ Rainha removida de ${position.coordinate}`)
  }
}
```

### Como Usar
1. Clique em uma célula para adicionar rainha
2. Clique novamente para remover
3. Console mostra feedback

---

## 📝 Exemplo 2: Validação em Tempo Real

### Objetivo
Mostrar erro se tentar colocar rainhas que se atacam.

### Código
```typescript
// Em src/utils/board.ts (adicionar)

export const validateQueenPlacement = (
  positions: Position[],
  newQueenPosition: Position
): { isValid: boolean; conflictWith?: Position } => {
  const occupied = getOccupiedPositions(positions)
  
  for (const queen of occupied) {
    if (doesQueenAttack(newQueenPosition, queen)) {
      return {
        isValid: false,
        conflictWith: queen
      }
    }
  }
  
  return { isValid: true }
}

// Em src/App.tsx (usar)

const handleCellClick = (position: Position) => {
  const validation = validateQueenPlacement(positions, position)
  
  if (!validation.isValid && validation.conflictWith) {
    setMessage(
      `❌ Conflito com rainha em ${validation.conflictWith.coordinate}`
    )
    return
  }
  
  // Colocar rainha...
  setMessage(`✅ Rainha em ${position.coordinate}`)
}
```

---

## 📝 Exemplo 3: Contador de Rainhas

### Objetivo
Mostrar quantas rainhas foram posicionadas.

### Código
```typescript
// Em src/App.tsx (adicionar)

const occupiedPositions = useMemo(
  () => getOccupiedPositions(positions),
  [positions]
)

const queenCount = occupiedPositions.length

// Na renderização
<div className="info-section">
  <p>
    Rainhas posicionadas: <strong>{queenCount}/3</strong>
  </p>
  {queenCount === 3 && (
    isValidSolution(positions) 
      ? <p>✅ Solução válida!</p>
      : <p>❌ Rainhas se atacam</p>
  )}
</div>
```

---

## 📝 Exemplo 4: Resolver Automaticamente

### Objetivo
Botão que encontra e exibe uma solução.

### Código
```typescript
// Em src/App.tsx (adicionar)

const handleAutoSolve = () => {
  const solutions = findThreeQueensSolutions(initialPositions)
  
  if (solutions.length === 0) {
    setMessage('❌ Nenhuma solução encontrada')
    return
  }
  
  const firstSolution = solutions[0]
  const updatedPositions = initialPositions.map(p => ({
    ...p,
    hasQueen: firstSolution.some(s => s.id === p.id)
  }))
  
  setPositions(updatedPositions)
  setMessage(
    `✅ Solução encontrada! (${solutions.length} soluções totais)`
  )
}

// Na renderização
<button onClick={handleAutoSolve}>Resolver Automaticamente</button>
```

---

## 📝 Exemplo 5: Histórico de Soluções

### Objetivo
Salvar e carregar soluções anteriores.

### Código
```typescript
// Em src/utils/board.ts (adicionar)

type SolutionHistory = {
  timestamp: Date
  positions: Position[]
}

export const saveSolution = (positions: Position[]): void => {
  const history: SolutionHistory[] = JSON.parse(
    localStorage.getItem('solutionHistory') || '[]'
  )
  
  history.push({
    timestamp: new Date(),
    positions: positions.filter(p => p.hasQueen)
  })
  
  localStorage.setItem('solutionHistory', JSON.stringify(history))
}

export const loadSolutionHistory = (): SolutionHistory[] => {
  return JSON.parse(
    localStorage.getItem('solutionHistory') || '[]'
  )
}

// Em src/App.tsx (usar)

const handleSaveSolution = () => {
  saveSolution(positions)
  setMessage('✅ Solução salva!')
}

const history = loadSolutionHistory()
```

---

## 📝 Exemplo 6: Exportar Solução em Notação Algébrica

### Objetivo
Converter solução para formato texto (ex: "A1, D4, F7").

### Código
```typescript
// Em src/utils/board.ts (adicionar)

export const solutionToString = (positions: Position[]): string => {
  const occupied = getOccupiedPositions(positions)
    .sort((a, b) => {
      if (a.row !== b.row) return b.row - a.row
      return a.column - b.column
    })
    .map(p => p.coordinate)
  
  return occupied.join(', ')
}

export const downloadSolution = (positions: Position[]): void => {
  const solutionText = solutionToString(positions)
  const element = document.createElement('a')
  element.setAttribute(
    'href',
    'data:text/plain;charset=utf-8,' + encodeURIComponent(solutionText)
  )
  element.setAttribute('download', 'solucao_rainhas.txt')
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

// Em src/App.tsx (usar)

const handleExport = () => {
  downloadSolution(positions)
}
```

---

## 📝 Exemplo 7: Verificar Todas as Soluções

### Objetivo
Mostrar todas as 24+ soluções possíveis.

### Código
```typescript
// Em src/App.tsx (adicionar)

const [solutions, setSolutions] = useState<Position[][]>([])
const [currentSolutionIndex, setCurrentSolutionIndex] = useState(0)

const handleFindAllSolutions = () => {
  const allSolutions = findThreeQueensSolutions(initialPositions)
  setSolutions(allSolutions)
  setCurrentSolutionIndex(0)
  
  if (allSolutions.length > 0) {
    applySolution(allSolutions[0])
  }
  
  setMessage(`✅ ${allSolutions.length} soluções encontradas!`)
}

const applySolution = (solution: Position[]) => {
  const updatedPositions = initialPositions.map(p => ({
    ...p,
    hasQueen: solution.some(s => s.id === p.id)
  }))
  setPositions(updatedPositions)
}

const handleNextSolution = () => {
  if (currentSolutionIndex < solutions.length - 1) {
    setCurrentSolutionIndex(currentSolutionIndex + 1)
    applySolution(solutions[currentSolutionIndex + 1])
  }
}

// Na renderização
<div className="solutions-panel">
  <button onClick={handleFindAllSolutions}>Encontrar Todas</button>
  <p>Solução {currentSolutionIndex + 1} de {solutions.length}</p>
  <button onClick={handleNextSolution} disabled={currentSolutionIndex >= solutions.length - 1}>
    Próxima
  </button>
</div>
```

---

## 📝 Exemplo 8: Modo Tutorial/Educativo

### Objetivo
Guiar o usuário passo a passo.

### Código
```typescript
// Em src/App.tsx (adicionar)

enum TutorialStep {
  INTRO = 'intro',
  PLACE_QUEENS = 'place_queens',
  VALIDATE = 'validate',
  SOLVED = 'solved'
}

const [tutorialStep, setTutorialStep] = useState<TutorialStep>(
  TutorialStep.INTRO
)

const tutorialMessages = {
  [TutorialStep.INTRO]: '👋 Bem-vindo! Clique em 3 células para colocar rainhas.',
  [TutorialStep.PLACE_QUEENS]: '🏰 Coloque 3 rainhas no tabuleiro.',
  [TutorialStep.VALIDATE]: '✓ Verifique se nenhuma rainha se ataca.',
  [TutorialStep.SOLVED]: '🎉 Parabéns! Você resolveu o problema!'
}

const handleCellClickTutorial = (position: Position) => {
  // Lógica...
  
  const queensCount = getOccupiedPositions(positions).length
  
  if (queensCount === 3 && isValidSolution(positions)) {
    setTutorialStep(TutorialStep.SOLVED)
  }
}
```

---

## 📝 Exemplo 9: Estatísticas de Performance

### Objetivo
Medir tempo de resolução e número de iterações.

### Código
```typescript
// Em src/utils/board.ts (adicionar)

type SolverStats = {
  solutionsFound: number
  iterationsPerformed: number
  timeElapsed: number
}

export const findThreeQueensSolutionsWithStats = (
  positions: Position[]
): { solutions: Position[][]; stats: SolverStats } => {
  const startTime = performance.now()
  let iterations = 0
  
  const solutions: Position[][] = []
  const emptyPositions = positions.filter(p => !p.hasQueen)
  
  const backtrack = (queens: Position[], startIndex: number): void => {
    iterations++
    
    if (queens.length === 3) {
      solutions.push([...queens])
      return
    }
    
    for (let i = startIndex; i < emptyPositions.length; i++) {
      const candidate = emptyPositions[i]
      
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
  
  const endTime = performance.now()
  
  return {
    solutions,
    stats: {
      solutionsFound: solutions.length,
      iterationsPerformed: iterations,
      timeElapsed: endTime - startTime
    }
  }
}
```

---

## 📝 Exemplo 10: Comparação com Outras Estratégias

### Objetivo
Comparar Backtracking com Random Search.

### Código
```typescript
// Em src/utils/board.ts (adicionar)

export const randomSearchSolution = (
  positions: Position[]
): Position[] | null => {
  const maxAttempts = 1000
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const shuffled = positions.sort(() => Math.random() - 0.5)
    const selected = shuffled.slice(0, 3)
    
    let valid = true
    for (let i = 0; i < selected.length; i++) {
      for (let j = i + 1; j < selected.length; j++) {
        if (doesQueenAttack(selected[i], selected[j])) {
          valid = false
          break
        }
      }
    }
    
    if (valid) return selected
  }
  
  return null
}

// Comparação
export const compareAlgorithms = (positions: Position[]) => {
  // Backtracking
  const btStart = performance.now()
  const { solutions: btSolutions, stats: btStats } = 
    findThreeQueensSolutionsWithStats(positions)
  const btTime = performance.now() - btStart
  
  // Random
  const rsStart = performance.now()
  const rsSolution = randomSearchSolution(positions)
  const rsTime = performance.now() - rsStart
  
  return {
    backtracking: { solutionsFound: btSolutions.length, time: btTime, iterations: btStats.iterationsPerformed },
    randomSearch: { found: rsSolution !== null, time: rsTime }
  }
}
```

---

## 🎯 Resumo de Exemplos

| Exemplo | Complexidade | Tempo | Valor Educativo |
|---------|-------------|-------|-----------------|
| 1. Posicionar Manualmente | ⭐ | 10 min | Alto |
| 2. Validação em Tempo Real | ⭐⭐ | 15 min | Alto |
| 3. Contador de Rainhas | ⭐ | 5 min | Médio |
| 4. Resolver Automaticamente | ⭐⭐ | 20 min | Alto |
| 5. Histórico de Soluções | ⭐⭐ | 25 min | Médio |
| 6. Exportar Solução | ⭐⭐ | 20 min | Médio |
| 7. Ver Todas as Soluções | ⭐⭐⭐ | 30 min | Alto |
| 8. Modo Tutorial | ⭐⭐⭐ | 35 min | Alto |
| 9. Estatísticas | ⭐⭐⭐ | 30 min | Alto |
| 10. Comparação Algoritmos | ⭐⭐⭐⭐ | 45 min | Muito Alto |

---

## 🚀 Próximos Passos

1. Escolha um exemplo que interesse
2. Copie o código
3. Integre em seu projeto
4. Teste no navegador
5. Adapte conforme necessário

**Divirta-se! 🎉**

