import { z } from 'zod';
import { paginationQueryValidator } from '../../common/pagination-model';

export type PaginationQuery = z.infer<typeof paginationQueryValidator>;
