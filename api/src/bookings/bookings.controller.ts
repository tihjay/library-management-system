import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { RolesGuard } from '../auth/roles.guard';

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

  // Admin/Librarian only
  @Get()
  @UseGuards(RolesGuard)
  findAll() {
    return this.bookingsService.findAll();
  }
}