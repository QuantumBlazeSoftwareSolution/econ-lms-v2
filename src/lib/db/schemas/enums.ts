import { pgEnum } from 'drizzle-orm/pg-core';

export const resourceTypeEnum = pgEnum('resource_type', ['VIDEO', 'PDF', 'PAST_PAPER', 'QUIZ']);
export type ResourceType = (typeof resourceTypeEnum.enumValues)[number];
