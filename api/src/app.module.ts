import { Module } from '@nestjs/common';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { BookingsModule } from './bookings/bookings.module';

@Module({
  imports: [
    BorrowRequestsModule,
    BookingsModule,
  ],
})
export class AppModule {}