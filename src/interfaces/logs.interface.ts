export interface ICreateLog {
    log_description: string,
    user_ip: string,
    user_id: number,
    affected_table: string,
    old_value?: string,
    new_value: string,
    register_date?: string,
    action_id: number
}

export interface ICreateErrorLog {
    affected_object: string,
    error_message: string,
    error_date?: string
}