import { Schema } from 'mongoose';

export const baseSchemaPlugin = (schema: Schema) => {
  schema.set('timestamps', true);
  schema.add({ isDeleted: { type: Boolean, default: false } });
  schema.index({ isDeleted: 1, createdAt: -1 });
};
