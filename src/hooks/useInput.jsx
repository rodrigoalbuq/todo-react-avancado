
import { useState, useCallback, useMemo } from "react";

export function useInput(valorInicial = '') {
    const [valor, setValor] = useState(valorInicial);

    const onChange = useCallback((e) => {
        setValor(e.target.value);
    }, []);

    const limpar = useCallback(() => setValor(''), []);

    // Memoizar o objeto retornado para evitar criação desnecessária
    return useMemo(() => ({
        valor,
        onChange,
        limpar
    }), [valor, onChange, limpar]);
}