import https from 'https';

const webhook = process.env.SLACK_WEBHOOK_URL;

if (!webhook) {
    throw new Error('SLACK_WEBHOOK_URL is not defined.');
}

const payload = JSON.stringify({
    text: '✅ Playwright GitHub Action completed successfully!'
});

const url = new URL(webhook);

const options: https.RequestOptions = {
    hostname: url.hostname,
    path: `${url.pathname}${url.search}`,
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
    }
};

const req = https.request(options, (res) => {
    console.log(`Slack response: ${res.statusCode}`);

    res.on('data', (chunk) => {
        console.log(chunk.toString());
    });
});

req.on('error', (error: Error) => {
    console.error('Slack notification failed:', error.message);
});

req.write(payload);
req.end();