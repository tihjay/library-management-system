import { BooksService } from './books.service';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    create(createBookDto: any): any;
    findAll(genreId?: string, search?: string, page?: string, limit?: string): Promise<{
        where: any;
        skip: number;
        take: number;
    }>;
    findOne(id: string): {
        id: number;
    };
    update(id: string, updateBookDto: any): any;
    remove(id: string): {
        id: number;
    };
}
