export declare class BooksService {
    create(createBookDto: any): any;
    findAll(genreId?: string, search?: string, page?: number, limit?: number): Promise<{
        where: any;
        skip: number;
        take: number;
    }>;
    findOne(id: number): {
        id: number;
    };
    update(id: number, updateBookDto: any): any;
    remove(id: number): {
        id: number;
    };
}
