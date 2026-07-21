import { GitHubInfo } from "./github";
import { TestSummary } from "./report-parser";

export function buildSlackMessage(
    github: GitHubInfo,
    report: TestSummary
) {

    const color = report.failed > 0 ? "#E01E5A" : "#2EB67D";

    const failedTests =
        report.failedTests.length > 0
            ? report.failedTests.map(test => `• ${test}`).join("\n")
            : "🎉 No failed tests";

    return {

        attachments: [
            {
                color,

                blocks: [

                    {
                        type: "header",
                        text: {
                            type: "plain_text",
                            text:
                            report.failed > 0
                            ? `🚨 ${github.suiteName} Suite Failed`
                            : `🚀 ${github.suiteName} Suite Passed`
                        }
                    },

                    {
                        type: "divider"
                    },

                    {
                        type: "section",
                        fields: [

                            {
                                type: "mrkdwn",
                                text:
                                    `*📦 Repository*\n${github.repository}`
                            },

                            {
                                type: "mrkdwn",
                                text:
                                    `*🌿 Branch*\n${github.branch}`
                            },

                            {
                                type: "mrkdwn",
                                text:
                                    `*👤 Triggered By*\n${github.actor}`
                            },

                            {
                                type: "mrkdwn",
                                text:
                                    `*🏷 Workflow*\n${github.workflow}`
                            }

                        ]
                    },

                    {
                        type: "divider"
                    },

                    {
                        type: "section",
                        text: {
                            type: "mrkdwn",
                            text:
`*📊 Test Summary*

• Total : ${report.total}

• Passed : ${report.passed} ✅

• Failed : ${report.failed} ❌

• Skipped : ${report.skipped} ⏭

• Flaky : ${report.flaky} 🔥

• Duration : ${report.duration}`
                        }
                    },

                    {
                        type: "divider"
                    },

                    {
                        type: "section",
                        text: {
                            type: "mrkdwn",
                            text:
`*❌ Failed Tests*

${failedTests}`
                        }
                    },

                    {
                        type: "divider"
                    },

                    {
                        type: "actions",

                        elements: [

                            {
                                type: "button",

                                text: {
                                    type: "plain_text",
                                    text: "🔗 View GitHub Run"
                                },

                                url: github.runUrl,

                                style: "primary"
                            }

                        ]
                    }

                ]

            }

        ]

    };

}