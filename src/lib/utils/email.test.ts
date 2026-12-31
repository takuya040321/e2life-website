import { afterEach, describe, expect, it, vi } from "vitest";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

import { sendContactEmail } from "./email";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  sendMock.mockReset();
});

describe("sendContactEmail", () => {
  it.each([
    { apiKey: undefined, to: "to@example.com" },
    { apiKey: "resend-key", to: undefined },
  ])("fails in production when mail settings are missing", async ({ apiKey, to }) => {
    vi.stubEnv("NODE_ENV", "production");
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const result = await sendContactEmail({
      apiKey,
      to,
      from: "from@example.com",
      name: "テスト太郎",
      email: "test@example.com",
      message: "テストメッセージ",
    });

    expect(result.ok).toBe(false);
    expect(sendMock).not.toHaveBeenCalled();
    expect(logSpy).not.toHaveBeenCalled();
    // 問い合わせた人の情報をログに残さない
    expect(JSON.stringify(errorSpy.mock.calls)).not.toContain("test@example.com");
  });

  it("returns ok and logs outside production when API key is missing", async () => {
    const consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const result = await sendContactEmail({
      apiKey: undefined,
      to: "to@example.com",
      from: "from@example.com",
      name: "テスト太郎",
      email: "test@example.com",
      message: "テストメッセージ",
    });
    expect(result).toEqual({ ok: true });
    expect(consoleLogSpy).toHaveBeenCalled();
    consoleLogSpy.mockRestore();
  });

  it("calls Resend.send with formatted body when API key is provided", async () => {
    sendMock.mockResolvedValueOnce({ data: { id: "email-1" }, error: null });

    const result = await sendContactEmail({
      apiKey: "resend-key",
      to: "to@example.com",
      from: "from@example.com",
      name: "テスト太郎",
      email: "test@example.com",
      company: "テスト株式会社",
      message: "テストメッセージ",
    });

    expect(result).toEqual({ ok: true });
    expect(sendMock).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "from@example.com",
        to: "to@example.com",
        replyTo: "test@example.com",
        subject: "お問い合わせ: テスト太郎様より",
      }),
    );
  });

  it("returns error when Resend send fails", async () => {
    sendMock.mockResolvedValueOnce({ data: null, error: { message: "API error" } });

    const result = await sendContactEmail({
      apiKey: "resend-key",
      to: "to@example.com",
      from: "from@example.com",
      name: "テスト太郎",
      email: "test@example.com",
      message: "テストメッセージ",
    });

    expect(result).toEqual({ ok: false, error: "API error" });
  });
});
