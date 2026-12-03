import { GenresService } from './genres.service';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
    create(createGenreDto: any): any;
    findAll(): any[];
    findOne(id: string): {
        id: number;
    };
    update(id: string, updateGenreDto: any): any;
    remove(id: string): {
        id: number;
    };
}
