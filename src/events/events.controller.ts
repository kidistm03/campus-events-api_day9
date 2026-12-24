import {
  Controller,
  Get,
  Param,
  Query,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';

import { EventsService } from './events.service';
import { Event } from './interfaces/event.interface';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { CreateEventDto } from './dto/create-event.dto';
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) { }

  @Get('upcoming')
  findUpcoming() {
    return this.eventsService.findUpcoming();
  }

  @Get()
  findAll(
    @Query()
    query: {
      category?: string;
      location?: string;
      isPublished?: string;
      sortBy?: string;
      order?: string;
      page?: string;
      limit?: string;
    },
  ) {
    return this.eventsService.findAll(query);
  }

  @Post()
  @UseGuards(ApiKeyGuard)
  create(@Body() body: CreateEventDto) {
    return this.eventsService.create(body);
  }

  @Get(':id/sessions')
  findEventSessions(@Param('id') id: string) {
    return this.eventsService.findEventSessions(id);
  }

  @Get(':id/sessions/:sessionId')
  findOneSession(
    @Param('id') id: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.eventsService.findOneSession(id, sessionId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }
}
