export interface ICreateEvaluationsDetails {
    detail_section_1: string,
    detail_section_2: string,
    detail_section_3: string,
    detail_section_4: string,
    detail_section_5: string,
    detail_section_6: string,
}

export interface ICreateEvaluations {
    evaluation_au_date?: Date,
    evaluation_date: Date,
    details: ICreateEvaluationsDetails,
    evaluated_id: number,
    evaluator_id: number
}

export interface ICreateEvaluationsPeriod {
    evaluation_period_name: string,
    evaluation_period_date_start: Date,
    evaluation_period_date_end: Date,
    status_id: number
}

export interface ICreateEvaluationsPromotions {
    promotion_date?: Date,
    memorandum?: Buffer,
    evaluation_id: number,
    position_propouse_id: number,
    position_approved_id: number,
    user_evaluated_id: number,
    approved_by_id: number
}

export interface ICreateEvaluationsProjects {
    project_id: number,
    evaluation_id: number
}