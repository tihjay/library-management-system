import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateBookingDto): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: string;
        spaceId: string;
        startTime: Date;
        endTime: Date;
    }>;
    findAll(): Promise<({
        user: {
            id: string;
            email: string;
            password: string;
        };
        space: {
            id: string;
            name: string;
            capacity: number;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: string;
        spaceId: string;
        startTime: Date;
        endTime: Date;
    })[]>;
}
