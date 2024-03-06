import { ControlEncrypts } from "src/config/entities/encrypt.entity"
import IShowConfigTable from "./config.interface"

type HttpBody = ControlEncrypts | IShowConfigTable[]
export default interface HttpResponse {
    body?: HttpBody,
    message: string
}