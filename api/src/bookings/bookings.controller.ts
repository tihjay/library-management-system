import {
  Body,
  Controller,
  Get,
  Post,
  Req,
} from '@nestjs/common';

import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('bookings')
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  @Post()
  create(
    @Req() req,
    @Body() dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(
      req.user.id,
      dto,
    );
  }

  @Get()
  findAll() {
    return this.bookingsService.findAll();
  }
}