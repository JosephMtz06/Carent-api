/**
 * Configura una nueva fecha como valor por default
 * @param days Si queremos colocar una fecha adelantada o atrasada, por defecto es 0 dias
 */
export default function dateDefault(days: number = 0): Date {
    const date = new Date()
    //Acomodamos la fecha
    date.setDate(date.getDate() + days)
    return date
}