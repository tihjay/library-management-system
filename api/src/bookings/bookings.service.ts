import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    userId: string,
    dto: CreateBookingDto,
  ) {
    const existingBooking =
      await this.prisma.booking.findFirst({
        where: {
          spaceId: dto.spaceId,

          startTime: {
            lt: new Date(dto.endTime),
          },

          endTime: {
            gt: new Date(dto.startTime),
          },
        },
      });

    if (existingBooking) {
      throw new ConflictException(
        'This space is already booked for the selected time.',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: true,
        space: true,
      },
    });
  }
}