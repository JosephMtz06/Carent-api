import { IDateInterval } from "src/interfaces/date.interface"

/**
 * Establece el intervalo fiscal para la carga de horas
 */
export default function dateInterval(): IDateInterval {
    const date = new Date()
    let start: string = `${date.getFullYear() - 1}-07-01` //Fecha inicial
    //Revisamos si estamos entre agosto-dic o entre en-jul
    if (date.getMonth() >= 7 && date.getMonth() <= 11) start = `${date.getFullYear()}-07-01`;
    //Si no estamos entre agosto-dic, estamos entre en-jul; devolvemos
    return {
        start: start,
        end: `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
    }
}