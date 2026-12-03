export declare class GenresService {
    create(createGenreDto: any): any;
    findAll(): any[];
    findOne(id: number): {
        id: number;
    };
    update(id: number, updateGenreDto: any): any;
    remove(id: number): {
        id: number;
    };
}
