export interface PageResult<T> {
    contents : T[],
    totalItems : number,
    totalPages : number,
    currentPage : number,
    size : number,
    links : number[]
}