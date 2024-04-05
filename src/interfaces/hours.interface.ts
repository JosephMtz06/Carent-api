export interface InfoHour {
    register_date?: Date,
    register_hour: number,
    load_observation: string
    user_id: number,
    status_load_id: number
}

export interface ICreateAdminHour {
    admin_hour_concept_id: number,
    approved_user_id?: number,
    approved_date?: Date,
}

export interface ICreateProjectHour {
    user_assigned_id: number
}