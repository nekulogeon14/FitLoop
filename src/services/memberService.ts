import { mockDb } from "./mockData";
export const memberService = {
  async getById(id: string) { return mockDb.members.find(m => m.id === id) ?? null; },
  async list() { return mockDb.members; }
};
