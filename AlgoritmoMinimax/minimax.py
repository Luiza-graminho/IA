from math import inf
from typing import Any, Iterable


MAX = 1
MIN = -1

VAZIO = 0
X = MAX
O = MIN


def vencedor(estado: tuple[int, ...]) -> int:
    """Retorna X, O ou 0 caso não exista vencedor."""

    combinacoes = [
        (0, 1, 2),
        (3, 4, 5),
        (6, 7, 8),

        (0, 3, 6),
        (1, 4, 7),
        (2, 5, 8),

        (0, 4, 8),
        (2, 4, 6)
    ]

    for a, b, c in combinacoes:

        if (
            estado[a] != VAZIO
            and estado[a] == estado[b]
            and estado[b] == estado[c]
        ):
            return estado[a]

    return VAZIO


def estado_terminal(estado: Any) -> bool:
    """Retorna True quando o jogo terminou."""

    if vencedor(estado) != VAZIO:
        return True

    if VAZIO not in estado:
        return True

    return False


def avaliacao(estado: Any) -> float:
    """Avalia um estado do ponto de vista de MAX."""

    resultado = vencedor(estado)

    if resultado == MAX:
        return 10

    if resultado == MIN:
        return -10

    return 0


def movimentos_possiveis(estado: Any) -> Iterable[Any]:
    """Retorna as posições vazias do tabuleiro."""

    return [
        i
        for i, casa in enumerate(estado)
        if casa == VAZIO
    ]


def aplicar_movimento(
    estado: Any,
    movimento: Any,
    jogador: int
) -> Any:
    """Aplica um movimento e retorna um novo estado."""

    novo_estado = list(estado)

    novo_estado[movimento] = jogador

    return tuple(novo_estado)


def minimax(estado: Any, profundidade: int, jogador: int) -> float:

    if profundidade < 0:
        raise ValueError(
            "A profundidade deve ser maior ou igual a zero."
        )

    if profundidade == 0 or estado_terminal(estado):
        return avaliacao(estado)

    if jogador == MAX:

        valor = -inf

        for movimento in movimentos_possiveis(estado):

            novo_estado = aplicar_movimento(
                estado,
                movimento,
                MAX
            )

            valor = max(
                valor,
                minimax(
                    novo_estado,
                    profundidade - 1,
                    MIN
                )
            )

        return valor

    if jogador != MIN:
        raise ValueError(
            "O jogador deve ser MAX ou MIN."
        )

    valor = inf

    for movimento in movimentos_possiveis(estado):

        novo_estado = aplicar_movimento(
            estado,
            movimento,
            MIN
        )

        valor = min(
            valor,
            minimax(
                novo_estado,
                profundidade - 1,
                MAX
            )
        )

    return valor

def melhor_movimento(estado: Any) -> Any:

    melhor_valor = -inf
    melhor_jogada = None

    movimentos = list(movimentos_possiveis(estado))

    for movimento in movimentos:

        novo_estado = aplicar_movimento(
            estado,
            movimento,
            MAX
        )

        valor = minimax(
            novo_estado,
            len(movimentos_possiveis(novo_estado)),
            MIN
        )

        if valor > melhor_valor:
            melhor_valor = valor
            melhor_jogada = movimento

    return melhor_jogada

tabuleiro = (
    X, O, VAZIO,
    VAZIO, X, O,
    VAZIO, VAZIO, VAZIO
)

print("Movimentos possíveis:")
print(list(movimentos_possiveis(tabuleiro)))

print("Melhor movimento da IA:")
print(melhor_movimento(tabuleiro))