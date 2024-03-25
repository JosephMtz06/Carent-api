import { ControlStatus } from "src/config/entities/status.entity";
import HttpResponse from "./http.interface";

/**
 * @param Y Tipado a devolver en el body del HttpResponse
 * @param T Tipado para crear una nueva fila
 * @param X Tipado para actualizar una nueva fila
 */
export default interface IServices<Y, T, X> {
    table: string,
    relationsTable: string[],
    findAll?(): Promise<HttpResponse<Y[]>>,
    findOne?(columnId: number): Promise<HttpResponse<Y>>,
    findPerCode?(columnCode: string): Promise<HttpResponse<Y>>,
    create?(payload: T): Promise<HttpResponse<Y>>,
    update?(columnId: number, payload: X): Promise<HttpResponse<Y>>
    statusInfo?(statusId: number): Promise<ControlStatus>
}