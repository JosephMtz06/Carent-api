export interface ICreateEvaluationsDetails {
    detail_section_1: string,
    detail_section_2: string,
    detail_section_3: string
}

export interface ICreateEvaluations {
    evaluation_au_date?: string,
    evaluation_date: string,
    details: ICreateEvaluationsDetails,
    evaluated_id: number,
    evaluator_id: number
}

export interface ICreateEvaluationsPeriod {
    evaluation_period_name: string,
    evaluation_period_date_start: string,
    evaluation_period_date_end: string,
    status_id: number
}

export interface ICreateEvaluationsPromotions {
    promotion_date?: string,
    memorandum?: Buffer,
    evaluation_id: number,
    position_propouse_id: number,
    position_approved_id?: number,
    user_evaluated_id: number,
    approved_by_id?: number
}

export interface ICreateEvaluationsProjects {
    project_id: number,
    evaluation_id: number
}