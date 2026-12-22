import { CoverageReport } from "monocart-coverage-reports";

const metrics = ["statements", "branches", "functions", "lines"];

export default class ExtensionCoverageReporter {
  entries = [];

  onTestEnd(_test, result) {
    const attachment = result.attachments.find(
      ({ name }) => name === "extension-coverage",
    );
    if (attachment?.body) {
      this.entries.push(...JSON.parse(attachment.body.toString()));
    }
  }

  async onEnd() {
    if (!this.entries.length) {
      console.error("No extension JavaScript coverage was recorded.");
      return { status: "failed" };
    }

    const report = new CoverageReport({
      name: "Extension E2E coverage",
      outputDir: "coverage/e2e",
      reports: ["html", "json-summary", "text"],
      sourceFilter: (source) => /(?:^|\/)src\/[^/]+\.js$/.test(source),
      sourcePath: (source) =>
        source.match(/(?:^|\/)(src\/[^/]+\.js)$/)?.[1] ?? source,
      all: { dir: "src", filter: "**/*.js" },
    });
    await report.add(this.entries);
    const summary = (await report.generate())?.summary;
    const failed = metrics.some((metric) => {
      const value = summary?.[metric];
      if (value?.total && Number(value.pct) >= 80) {
        return false;
      }
      console.error(`E2E ${metric}: ${value?.pct ?? "missing"}% (minimum 80%)`);
      return true;
    });
    if (failed) return { status: "failed" };
  }
}
