import {
  Controller,
  Get,
  Query,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ClassifyResult, ClassifyService } from './classify.service';

@Controller('classify')
export class ClassifyController {
  constructor(private readonly classifyService: ClassifyService) {}

  @Get()
  async classify(
    @Query('name') name: string | string[] | undefined,
  ): Promise<ClassifyResult> {
    // returs 400 if name is empty or missing
    if (name === undefined || name === null || name === '') {
      throw new HttpException(
        { status: 'error', message: 'Missing or empty name parameter' },
        HttpStatus.BAD_REQUEST,
      );
    }

    // returns 422 if name is an array
    if (Array.isArray(name)) {
      throw new HttpException(
        { status: 'error', message: 'Name must be a string' },
        HttpStatus.UNPROCESSABLE_ENTITY,
      );
    }

    // check for whitespace and trim it them recheck if name is empty after trimming
    const trimmedName: string = name.trim();
    if (trimmedName === '') {
      throw new HttpException(
        { status: 'error', message: 'Missing or empty name' },
        HttpStatus.BAD_REQUEST,
      );
    }

    return this.classifyService.classifyName(trimmedName.toLowerCase());
  }
}
