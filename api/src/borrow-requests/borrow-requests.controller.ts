import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { RolesGuard } from '../auth/roles.guard';

type BorrowStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'BORROWED'
  | 'RETURNED'
  | 'REJECTED';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  @Post()
  create(
    @Req() req,
    @Body() dto: CreateBorrowRequestDto,
  ) {
    return this.borrowRequestsService.create(
      req.user.id,
      dto.bookId,
    );
  }

  @Get()
  @UseGuards(RolesGuard)
  findAll() {
    return this.borrowRequestsService.findAll();
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: BorrowStatus,
  ) {
    return this.borrowRequestsService.updateStatus(
      id,
      status,
    );
  }
}