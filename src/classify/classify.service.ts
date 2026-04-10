import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

export interface GenderizedResponse {
  name: string;
  gender: 'male' | 'female' | null;
  probability: number;
  count: number;
}

export interface ClassifyData {
  name: string;
  gender: 'male' | 'female';
  probability: number;
  sample_size: number;
  is_confident: boolean;
  processed_at: String;
}

export interface ClassifyResult {
  status: 'success';
  data: ClassifyData;
}

@Injectable()
export class ClassifyService {
  async classifyName(name: string): Promise<ClassifyResult> {
    const GENDERIZE_URL = `https://api.genderize.io?name=${encodeURIComponent(name)}`;

    let genderizeResponse: GenderizedResponse;

    try {
      const response = await fetch(GENDERIZE_URL);
      if (!response.ok) {
        throw new Error(`Genderize responded with status ${response.status}`);
      }

      genderizeResponse = (await response.json()) as GenderizedResponse;
    } catch (error) {
      // could not reach api
      throw new HttpException(
        { status: 'error', message: 'Failed to reach Genderize API' },
        HttpStatus.BAD_GATEWAY,
      );
    }

    // gender is null or count is 0
    if (!genderizeResponse.gender || genderizeResponse.count === 0) {
      throw new HttpException(
        {
          status: 'error',
          message: 'No Prediction Available for the given name',
        },
        HttpStatus.UNPROCESSABLE_ENTITY,
      );
    }

    const gender = genderizeResponse.gender as 'male' | 'female';

    const { probability, count } = genderizeResponse;

    const sample_size = count;

    const is_confident: boolean = probability >= 0.7 && sample_size >= 100;

    const processed_at: string = new Date().toISOString();

    return {
      status: 'success',
      data: {
        name,
        gender,
        probability,
        sample_size,
        is_confident,
        processed_at,
      },
    };
  }
}
