export default interface HttpResponse<T> {
    body?: T,
    message: string
}