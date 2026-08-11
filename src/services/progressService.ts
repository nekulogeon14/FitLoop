import { mockDb } from "./mockData";
import type { DailyProgress } from "../types/domain";

export const progressService = {
  async list(memberId: string) {
    return mockDb.getProgress(memberId);
  },
  async save(record: DailyProgress) {
    return mockDb.upsertProgress(record);
  },
  async remove(id: string) {
    mockDb.deleteProgress(id);
  }
};
