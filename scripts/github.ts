export interface GitHubInfo {
    repository: string;
    branch: string;
    actor: string;
    workflow: string;
    runId: string;
    runNumber: string;
    commitSha: string;
    runnerOS: string;
    runUrl: string;
    suiteName: string;
}

export function getGitHubInfo(): GitHubInfo {

    const repository = process.env.GITHUB_REPOSITORY ?? "Local";
    const branch = process.env.GITHUB_REF_NAME ?? "Local";
    const actor = process.env.GITHUB_ACTOR ?? "Local";
    const workflow = process.env.GITHUB_WORKFLOW ?? "Playwright";
    const runId = process.env.GITHUB_RUN_ID ?? "";
    const runNumber = process.env.GITHUB_RUN_NUMBER ?? "";
    const commitSha = process.env.GITHUB_SHA ?? "";
    const runnerOS = process.env.RUNNER_OS ?? "Windows";
    const suiteName =
    process.env.SUITE_NAME ?? "Unknown";

    const server = process.env.GITHUB_SERVER_URL ?? "https://github.com";

    const runUrl =
        runId !== ""
            ? `${server}/${repository}/actions/runs/${runId}`
            : "Running Locally";

    return {
        repository,
        branch,
        actor,
        workflow,
        runId,
        runNumber,
        commitSha: commitSha.substring(0, 7),
        runnerOS,
        suiteName,
        runUrl
    };
}