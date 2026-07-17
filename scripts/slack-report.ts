import { parsePlaywrightReport } from "./report-parser";
import { getGitHubInfo } from "./github";
import { buildSlackMessage } from "./slack-builder";

async function sendSlackNotification() {

    const report = parsePlaywrightReport();

    const github = getGitHubInfo();

    const payload = buildSlackMessage(
        github,
        report
    );

    const webhook = process.env.SLACK_WEBHOOK_URL;

    if (!webhook) {

        throw new Error(
            "SLACK_WEBHOOK_URL not found."
        );

    }

    const response = await fetch(webhook, {

        method: "POST",

        headers: {

            "Content-Type":"application/json"

        },

        body: JSON.stringify(payload)

    });

    if (!response.ok) {

        throw new Error(
            `Slack Error ${response.status}`
        );

    }

    console.log("✅ Slack notification sent.");

}

sendSlackNotification().catch(console.error);