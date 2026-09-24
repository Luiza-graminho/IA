import React, { useState, useMemo } from 'react'
import './App.css'

// ============================================================================
// TIPOS
// ============================================================================

export interface Position {
  id: string
  row: number
  column: number
  coordinate: string
  hasQueen: boolean
}

export interface BoardState {
  positions: Position[]
  selectedPosition: Position | null
}

// ============================================================================
// UTILITÁRIOS DO TABULEIRO
// ============================================================================

const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const
const BOARD_SIZE = 8

/**
 * Gera dinamicamente todas as 64 posições do tabuleiro de xadrez
 */
const generateBoard = (): Position[] => {
  const positions: Position[] = []

  for (let rowNum = BOARD_SIZE; rowNum >= 1; rowNum--) {
    for (let colNum = 0; colNum < BOARD_SIZE; colNum++) {
      const column = COLUMNS[colNum]
      const coordinate = `${column}${rowNum}`

      positions.push({
        id: coordinate,
        row: rowNum,
        column: colNum + 1,
        coordinate,
        hasQueen: false,
      })
    }
  }

  return positions
}

/**
 * Obtém uma posição específica pelo seu ID/coordenada
 */
export const getPosition = (positions: Position[], coordinate: string): Position | undefined => {
  return positions.find((pos) => pos.coordinate === coordinate)
}

/**
 * Alterna o estado de rainha em uma posição
 * Preparado para o algoritmo das 3 rainhas
 */
export const toggleQueen = (position: Position): Position => {
  return {
    ...position,
    hasQueen: !position.hasQueen,
  }
}

/**
 * Verifica se uma posição é válida para colocar uma rainha
 * Será expandido para validações do algoritmo das 3 rainhas
 */
export const isValidPosition = (position: Position, occupiedPositions: Position[]): boolean => {
  return !occupiedPositions.some(
    (occupied) => occupied.id !== position.id && doesQueenAttack(position, occupied)
  )
}

/**
 * Identifica quais posições estão ocupadas por rainhas
 */
export const getOccupiedPositions = (positions: Position[]): Position[] => {
  return positions.filter((pos) => pos.hasQueen)
}

/**
 * Verifica se duas rainhas se atacam
 * Será expandido para o algoritmo das 3 rainhas
 */
export const doesQueenAttack = (queen1: Position, queen2: Position): boolean => {
  const rowDiff = Math.abs(queen1.row - queen2.row)
  const columnDiff = Math.abs(queen1.column - queen2.column)

  return rowDiff === 0 || columnDiff === 0 || rowDiff === columnDiff
}

/**
 * Obtém todas as posições de uma linha
 */
export const getRowPositions = (positions: Position[], row: number): Position[] => {
  return positions.filter((pos) => pos.row === row)
}

/**
 * Obtém todas as posições de uma coluna
 */
export const getColumnPositions = (positions: Position[], column: number): Position[] => {
  return positions.filter((pos) => pos.column === column)
}

/**
 * Obtém todas as posições de uma diagonal
 * Preparado para o algoritmo das 3 rainhas
 */
export const getDiagonalPositions = (
  positions: Position[],
  row: number,
  column: number
): Position[] => {
  return positions.filter((pos) => {
    const rowDiff = Math.abs(pos.row - row)
    const colDiff = Math.abs(pos.column - column)
    return rowDiff === colDiff && rowDiff > 0
  })
}

// ============================================================================
// COMPONENTES
// ============================================================================

interface CellProps {
  position: Position
  isSelected: boolean
  isConflict: boolean
  onClick: (position: Position) => void
}

/**
 * Componente Cell - Representa uma célula individual do tabuleiro
 */
const Cell: React.FC<CellProps> = ({ position, isSelected, isConflict, onClick }) => {
  const isBlackCell = (position.row + position.column) % 2 === 0

  return (
    <div
      className={`cell ${isBlackCell ? 'black' : 'white'} ${isSelected ? 'selected' : ''} ${
        isConflict ? 'conflict' : ''
      }`}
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

interface BoardProps {}

/**
 * Componente Board - Tabuleiro principal de xadrez
 */
const Board: React.FC<BoardProps> = () => {
  const [positions, setPositions] = useState<Position[]>(() => generateBoard())
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null)

  const conflictInfo = useMemo(() => {
    const queens = positions.filter((position) => position.hasQueen)
    const conflictIds = new Set<string>()
    const conflictDescriptions: string[] = []

    for (let index = 0; index < queens.length; index += 1) {
      for (let compareIndex = index + 1; compareIndex < queens.length; compareIndex += 1) {
        const queenA = queens[index]
        const queenB = queens[compareIndex]

        if (!doesQueenAttack(queenA, queenB)) {
          continue
        }

        conflictIds.add(queenA.id)
        conflictIds.add(queenB.id)

        if (queenA.row === queenB.row) {
          conflictDescriptions.push(`Linha ${queenA.row}: ${queenA.coordinate} x ${queenB.coordinate}`)
        } else if (queenA.column === queenB.column) {
          conflictDescriptions.push(`Coluna ${queenA.column}: ${queenA.coordinate} x ${queenB.coordinate}`)
        } else {
          conflictDescriptions.push(`Diagonal: ${queenA.coordinate} x ${queenB.coordinate}`)
        }
      }
    }

    return {
      conflictIds,
      conflictDescriptions,
      conflictCount: conflictIds.size,
      totalPairs: conflictDescriptions.length,
    }
  }, [positions])

  const handleCellClick = (position: Position) => {
    setSelectedPosition(position)
    setPositions((currentPositions) =>
      currentPositions.map((currentPosition) =>
        currentPosition.id === position.id
          ? toggleQueen(currentPosition)
          : currentPosition
      )
    )
  }

  const handleClearBoard = () => {
    setSelectedPosition(null)
    setPositions((currentPositions) =>
      currentPositions.map((currentPosition) => ({
        ...currentPosition,
        hasQueen: false,
      }))
    )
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
              isConflict={conflictInfo.conflictIds.has(position.id)}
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

        <p className={conflictInfo.conflictCount > 0 ? 'conflict-status active' : 'conflict-status'}>
          <strong>Conflitos:</strong>{' '}
          {conflictInfo.conflictCount > 0
            ? `${conflictInfo.conflictCount} rainhas envolvidas em ${conflictInfo.totalPairs} ataque(s)`
            : 'Nenhum'}
        </p>

        {conflictInfo.conflictDescriptions.length > 0 && (
          <ul className="conflict-list">
            {conflictInfo.conflictDescriptions.map((description) => (
              <li key={description}>{description}</li>
            ))}
          </ul>
        )}

        <button type="button" className="clear-board-button" onClick={handleClearBoard}>
          Limpar tabuleiro
        </button>
      </div>
    </div>
  )
}

// ============================================================================
// APP PRINCIPAL
// ============================================================================

function App() {
  return (
    <>
      <Board />
    </>
  )
}

export default App
