import { DateIntervalReq } from "src/hours/entities/api/hours-request.entity";
import HttpResponse from "./http.interface";

export default interface IHoursIntervalPropierties<T> {
    findAllPerDate(payload: DateIntervalReq): Promise<HttpResponse<T[]>>,
}