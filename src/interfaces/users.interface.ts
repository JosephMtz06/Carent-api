export interface ICreateContactUsers {
    primary_mail: string,
    secondary_mail?: string,
    primary_phone: string,
    secondary_phone?: string
}

export interface ICreateIdentityUsers {
    identity_type_id: number,
    identity_number: string
}

export interface ICreateUsers {
    user_code: string,
    password: string,
    time_change_password?: string,
    first_name: string,
    second_name?: string,
    first_surname: string,
    second_surname?: string,
    birthday: string,
    position_id: number,
    department_id: number,
    parish_id: number,
    admission_date?: string,
    departure_date?: string,
    login_date?: string,
    is_admin?: number,
    status_id: number,
    contact: ICreateContactUsers,
    identity: ICreateIdentityUsers
}