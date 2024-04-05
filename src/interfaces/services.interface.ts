import { ControlStatus } from "src/config/entities/status.entity";
import HttpResponse from "./http.interface";

export class ServicesPropierties {
    protected table: string
    protected relationsTable: string[]

    /**
     * Asignacion de propiedades de la Entidad
     * @param tableTarget Detalla el nombre de la tabla para la informacion de salida
     * @param relations En un array de strings detalla las relaciones definidas en TypeOrm para su muestra
     */
    constructor(tableTarget: string, relations?: string[]) {
        this.table = tableTarget
        this.relationsTable = relations
    }
}
/**
 * @param Y Tipado a devolver en el body del HttpResponse
 * @param T Tipado para crear una nueva fila
 * @param X Tipado para actualizar una nueva fila
 */
export default abstract class IServices<Y, T, X> {
    /**
     * Devuelve todos los valores de la tabla seleccionada
     */
    abstract findAll?(): Promise<HttpResponse<Y[]>>

    /**
     * Devuelve solo un valor de la tabla seleccionada por su primary_key
     * @param columnId Almacena el valor numerico del primary_key a buscar
     */
    abstract findOne?(columnId: number): Promise<HttpResponse<Y>>

    /**
     * Devuelve un valor para algunas tablas que tienen codigo como ColumnaUnica
     * @param columnCode Almacena el valor numerico del codigo
     */
    abstract findPerCode?(columnCode: string): Promise<HttpResponse<Y>>


    /**
     * Crea una nueva fila en la entidad seleccionada
     * @param payload Almacena la informacion de la entidad antes de ingresar una nueva fila
     */
    abstract create?(payload: T): Promise<HttpResponse<Y>>

    /**
     * Actualiza una fila de la entidad
     * @param columnId Valor numerico del primary_key de la entidad
     * @param payload Informacion de la entidad a actualizar
     */
    abstract update?(columnId: number, payload: X): Promise<HttpResponse<Y>>

    /**
     * Para algunos servicios, devuelve la informacion de los status generales
     * @param statusId Almacena el valor numero de la primary_key de la tabla status
     */
    abstract statusInfo?(statusId: number): Promise<ControlStatus>
}