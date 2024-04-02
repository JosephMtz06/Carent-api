export interface ICreateBillings {
    billing_description: string,
    billing_number: string,
    billing_value: number,
    control_number?: string,
    billings_observations?: string,
    billing_date?: string,
    payment_date?: string,
    billing_cancel_id?: number,
    project_id: number,
    bill_concept_id: number,
    iva_id?: number,
    islr_id?: number,
    retention_id?: number,
    biller_id: number,
    status_id: number
}