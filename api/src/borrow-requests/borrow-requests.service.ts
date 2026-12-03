import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
type BorrowStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'BORROWED'
  | 'RETURNED'
  | 'REJECTED';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(
    private prisma: PrismaService,
  ) {}

  async create(userId: string, bookId: string) {
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: true,
        book: true,
      },
    });
  }

  async updateStatus(
    id: string,
    status: BorrowStatus,
  ) {
    const request =
      await this.prisma.borrowRequest.findUnique({
        where: { id },
      });

    let fineAmount = request?.fineAmount ?? 0;

    if (
      status === 'RETURNED' &&
      request?.dueDate
    ) {
      fineAmount = calculateFine(
        request.dueDate,
        new Date(),
        5,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        returnedAt:
  status === 'RETURNED'
            ? new Date()
            : undefined,
        fineAmount,
      },
    });
  }
}