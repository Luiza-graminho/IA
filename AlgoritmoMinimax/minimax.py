def minimax(estado, profundidade, jogador):
    if profundidade == 0 or estado_terminal(estado):
        return avaliacao(estado)

    if jogador == MAX:
        valor = -infinito
        for movimento in movimentos_possiveis(estado):
            novo_estado = aplicar_movimento(estado, movimento)
            valor = max(valor, minimax(novo_estado, profundidade - 1, MIN))
        return valor
    else:
        valor = +infinito
        for movimento in movimentos_possiveis(estado):
            novo_estado = aplicar_movimento(estado, movimento)
            valor = min(valor, minimax(novo_estado, profundidade - 1, MAX))
        return valor