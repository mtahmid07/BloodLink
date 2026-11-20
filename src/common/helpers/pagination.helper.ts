import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';

export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class PaginationQueryDto {
  page?: number = 1;
  limit?: number = 10;
}

export async function paginate<T extends ObjectLiteral>(
  queryBuilder: SelectQueryBuilder<T>,
  q: PaginationQueryDto,
): Promise<PaginationResult<T>> {
  const page = q.page && q.page > 0 ? Number(q.page) : 1;
  const limit = q.limit && q.limit > 0 ? Number(q.limit) : 10;
  const skip = (page - 1) * limit;

  const [data, total] = await queryBuilder
    .skip(skip)
    .take(limit)
    .getManyAndCount();

  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}