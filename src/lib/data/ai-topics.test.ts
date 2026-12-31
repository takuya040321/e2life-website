import { describe, expect, it } from "vitest";

import { aiTopics, getAiTopic } from "./ai-topics";

describe("aiTopics", () => {
  it("has 12 topics with unique slugs", () => {
    expect(aiTopics).toHaveLength(12);
    const slugs = aiTopics.map((topic) => topic.slug);
    expect(new Set(slugs).size).toBe(12);
  });

  it("each topic has summary, overview and howSteps", () => {
    for (const topic of aiTopics) {
      expect(topic.summary.length).toBeGreaterThan(0);
      expect(topic.overview.length).toBeGreaterThan(0);
      expect(topic.howSteps?.length).toBeGreaterThanOrEqual(4);
      for (const step of topic.howSteps ?? []) {
        expect(step.title.length).toBeGreaterThan(0);
        expect(step.body.length).toBeGreaterThan(0);
        expect(step.step).toBeGreaterThan(0);
      }
    }
  });

  it("describes curation as a paused weekly mechanism", () => {
    const curation = getAiTopic("curation");
    expect(curation?.summary).toContain("休止中");
    expect(curation?.overview).toContain("休止");
    expect(JSON.stringify(curation)).not.toContain("毎日定時");
  });

  it("getAiTopic returns the matching topic or undefined", () => {
    expect(getAiTopic("sns")?.title).toBe("SNS 発信の下書きづくり");
    expect(getAiTopic("unknown")).toBeUndefined();
  });
});
