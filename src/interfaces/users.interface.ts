export interface ICreateUsers {
    user_code: string,
    password: string,
    time_change_password?: Date,
    first_name: string,
    second_name?: string,
    first_surname: string,
    second_surname?: string,
    birthday: Date,
    position_id: number,
    department_id: number,
    parish_id: number,
    admission_date?: Date,
    departure_date?: Date,
    login_date?: Date,
    status_id: number
}

export interface ICreateContactUsers {
    user_id: number,
    primary_mail: string,
    secondary_mail?: string,
    primary_phone: string,
    secondary_phone?: string
}

export interface ICreateIdentityUsers extends Pick<ICreateContactUsers, 'user_id'> {
    identity_type_id: number,
    identity_number: string
}