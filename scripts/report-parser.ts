import fs from 'fs';

export interface TestSummary {
    total: number;
    passed: number;
    failed: number;
    skipped: number;
    flaky: number;
    duration: string;
    failedTests: string[];
}

export function parsePlaywrightReport(reportPath = 'reports/results.json'): TestSummary {

    const report = JSON.parse(
        fs.readFileSync(reportPath, 'utf-8')
    );

    const stats = report.stats;

    const failedTests: string[] = [];

    for (const suite of report.suites ?? []) {

        for (const spec of suite.specs ?? []) {

            for (const test of spec.tests ?? []) {

                for (const result of test.results ?? []) {

                    if (result.status === 'failed') {
                        failedTests.push(spec.title);
                    }

                }

            }

        }

    }

    return {

        total:
            stats.expected +
            stats.unexpected +
            stats.skipped +
            stats.flaky,

        passed: stats.expected,

        failed: stats.unexpected,

        skipped: stats.skipped,

        flaky: stats.flaky,

        duration: formatDuration(stats.duration),

        failedTests

    };

}

function formatDuration(durationMs: number): string {

    const totalSeconds = Math.floor(durationMs / 1000);

    const minutes = Math.floor(totalSeconds / 60);

    const seconds = totalSeconds % 60;

    return `${minutes}m ${seconds}s`;

}