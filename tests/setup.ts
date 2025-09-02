import { vi } from "vitest";

vi.mock("../src/shared/supabaseClient", () => {
  return {
    supabase: {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      insert: vi
        .fn()
        .mockResolvedValue({
          data: [{ id: 1, email: "test@example.com" }],
          error: null,
        }),
      delete: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      lt: vi.fn().mockReturnThis(),
    },
  };
});
