from math import inf
from typing import Any, Iterable


MAX = 1
MIN = -1


def estado_terminal(estado: Any) -> bool:
    """Retorna True quando o estado não possui mais jogadas relevantes."""
    raise NotImplementedError("Defina estado_terminal para o jogo utilizado.")


def avaliacao(estado: Any) -> float:
    """Avalia um estado do ponto de vista do jogador MAX."""
    raise NotImplementedError("Defina avaliacao para o jogo utilizado.")


def movimentos_possiveis(estado: Any) -> Iterable[Any]:
    """Retorna os movimentos legais para o estado informado."""
    raise NotImplementedError("Defina movimentos_possiveis para o jogo utilizado.")


def aplicar_movimento(estado: Any, movimento: Any) -> Any:
    """Aplica um movimento e retorna um novo estado."""
    raise NotImplementedError("Defina aplicar_movimento para o jogo utilizado.")


def minimax(estado: Any, profundidade: int, jogador: int) -> float:
    if profundidade < 0:
        raise ValueError("A profundidade deve ser maior ou igual a zero.")

    if profundidade == 0 or estado_terminal(estado):
        return avaliacao(estado)

    if jogador == MAX:
        valor = -inf
        for movimento in movimentos_possiveis(estado):
            novo_estado = aplicar_movimento(estado, movimento)
            valor = max(valor, minimax(novo_estado, profundidade - 1, MIN))
        return valor

    if jogador != MIN:
        raise ValueError("O jogador deve ser MAX ou MIN.")

    valor = inf
    for movimento in movimentos_possiveis(estado):
        novo_estado = aplicar_movimento(estado, movimento)
        valor = min(valor, minimax(novo_estado, profundidade - 1, MAX))
    return valor