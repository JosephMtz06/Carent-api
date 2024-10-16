export interface ICreateClients {
    partner_id: number,
    client_code: string,
    client_address: string,
    rif: string,
    nit?: number,
    bussiness_name: string,
    country_id: number,
    tax_phone: string,
    website?: string,
    tax_mail: string,
    sector_id: number,
    service_id: number,
    status_id: number
}