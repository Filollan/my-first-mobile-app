import { useState } from 'react';
import { Alert } from 'react-native';

const MIN_VALUE = 0;
const MAX_VALUE = 20;

export default function useCounter(initialValue: number = 0) {
    const [count, setCount] = useState(initialValue);
    const [history, setHistory] = useState<number[]>([initialValue]);

    const increment = () => {
        if (count < MAX_VALUE) {
            const newValue = count + 1;
            setCount(newValue);
            setHistory((prev) => [...prev, newValue]);
        }
    };

    const reset = () => {
        setCount(0);
        setHistory((prev) => [...prev, 0]);
    };

    const confirmReset = () => {
        Alert.alert(
            'Reiniciar contador',
            '¿Estás seguro de que deseas reiniciar el contador a 0?',
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Reiniciar', style: 'destructive', onPress: reset },
            ],
        );
    };

    const decrement = () => {
        if (count > MIN_VALUE) {
            const newValue = count - 1;
            setCount(newValue);
            setHistory((prev) => [...prev, newValue]);
        }
    };

    return {
        count,
        history,
        onIncrement: increment,
        onDecrement: decrement,
        onReset: reset,
        onConfirmReset: confirmReset,
    };
}
