export type Paged<T> = {
    items: T[];
    page: number;
    limit: number;
    total: number;
    totalPages: number
};