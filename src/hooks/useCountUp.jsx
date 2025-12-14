import { useEffect, useState } from "react";

export function useCountUp(valorFinal, duracion = 800) {
  const [valor, setValor] = useState(0);

  useEffect(() => {
    let inicio = 0;
    const incremento = Math.ceil(valorFinal / (duracion / 16));

    const timer = setInterval(() => {
      inicio += incremento;
      if (inicio >= valorFinal) {
        setValor(valorFinal);
        clearInterval(timer);
      } else {
        setValor(inicio);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [valorFinal, duracion]);

  return valor;
}
