export interface ICreateProjects {
    project_description: string,
    hiring_date?: string,
    project_value: number,
    project_quotas: number,
    average_rate: number,
    closure_date?: string,
    client_id: number,
    partner_id: number,
    quality_partner_id: number,
    manager_id: number,
    currency_id: number,
    company_id: number,
    status_id: number
}

export interface ICreateProjectDepartment {
    hours_assigned: number,
    department_id: number,
    project_id: number,
    manager_id: number
}

export interface ICreateProjectAssigned {
    assigned_hours: number,
    department_assigned_id: number,
    user_id: number,
    status_id: number
}

//Reference interface
export interface IAdditionalProjectValue {
    additional_project_value: number,
    register_date?: string,
    project_id: number,
    status_id: number
}

export interface IAdditionalProjectHours {
    additional_hour: number,
    register_date?: string,
    department_assigned_id: number,
    status_id: number
}

export interface IClosureProject {
    closure_comments: string,
    project_id: number
}

//Interval project evuation
export interface IProjectsEvalInterval {
    interval_date?: string,
    project_id: number
}