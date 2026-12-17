# Centum Trace SDK

TypeScript SDK for capturing LLM traces and sending them to [Centum Trace](https://centumtrace.com).

The SDK currently supports OpenAI response capture. It records the model, provider, execution status, latency, input/output, token usage, cost fields, metadata, and error details, then sends the trace to your Centum Trace API.

## Features

- Capture successful and failed LLM calls
- Measure request latency
- Capture input and output content
- Record input, output, and total token usage
- Calculate cost for models with configured pricing
- Attach metadata to traces
- Send traces to your Centum Trace project

## Requirements

- Node.js 18 or later (the SDK uses the built-in `fetch` API)
- A Centum Trace project and API key
- An OpenAI API client for the OpenAI integration

## Installation

```bash
npm install @centumtrace/sdk
```

If you use pnpm:

```bash
pnpm add @centumtrace/sdk
```

Install the OpenAI SDK separately if you do not already have it:

```bash
npm install openai
```

## Quick start

### 1. Configure your environment

Create a `.env` file in your application:

```env
CENTUMTRACE_API_KEY=your_centumtrace_project_api_key
CENTUMTRACE_BASE_URL=https://your-centumtrace-api-url
OPENAI_API_KEY=your_openai_api_key
```

Use the API URL provided for your Centum Trace deployment. If `baseUrl` is omitted, the SDK defaults to `http://localhost:8000`.

Do not expose your Centum Trace API key in browser-side code or commit it to source control.

### 2. Initialize Centum Trace

```typescript
import { CentumTrace } from '@centumtrace/sdk';

const centumTrace = new CentumTrace({
  apiKey: process.env.CENTUMTRACE_API_KEY!,
  baseUrl: process.env.CENTUMTRACE_BASE_URL,
});
```

### 3. Capture an OpenAI request

The current OpenAI adapter expects the request object passed to `capture` to contain a `message` property. The response is expected to expose `output_text`, `model`, and the Responses API usage fields.

```typescript
import OpenAI from 'openai';
import { CentumTrace } from '@centumtrace/sdk';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const centumTrace = new CentumTrace({
  apiKey: process.env.CENTUMTRACE_API_KEY!,
  baseUrl: process.env.CENTUMTRACE_BASE_URL,
});

async function askOpenAI(message: string) {
  const trace = centumTrace.startTrace({
    provider: 'openai',
    model: 'gpt-4',
  });

  const response = await trace.capture(
    { message },
    () =>
      openai.responses.create({
        model: 'gpt-4',
        input: message,
      }),
  );

  return response.output_text;
}

askOpenAI('Explain how LLM observability works.')
  .then(console.log)
  .catch(console.error);
```

`capture` returns the original result from your LLM function, so you can continue using the provider response as usual.

## Capturing errors

If the LLM function throws an error, the SDK attempts to send an error trace with the error type and message, then rethrows the original error.

```typescript
const trace = centumTrace.startTrace({
  provider: 'openai',
  model: 'gpt-4',
});

try {
  const response = await trace.capture(
    { message: 'Hello!' },
    () =>
      openai.responses.create({
        model: 'gpt-4',
        input: 'Hello!',
      }),
  );

  console.log(response.output_text);
} catch (error) {
  console.error('OpenAI request failed:', error);
}
```

## API reference

### `new CentumTrace(config)`

Creates a Centum Trace client.

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `apiKey` | `string` | Yes | Centum Trace project API key |
| `baseUrl` | `string` | No | Centum Trace API base URL. Defaults to `http://localhost:8000` |

### `startTrace(options)`

Starts a trace and returns a `Trace` instance.

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `provider` | `string` | Yes | Provider identifier. Currently supported: `openai` |
| `model` | `string` | Yes | Model name associated with the request |

Example:

```typescript
const trace = centumTrace.startTrace({
  provider: 'openai',
  model: 'gpt-4',
});
```

An unsupported provider causes `startTrace` to throw an error.

### `trace.capture(input, fn)`

Runs an asynchronous LLM operation, captures its result or error, and returns the original result.

```typescript
const result = await trace.capture(
  { message: 'Your prompt' },
  async () => {
    // Return the provider response from this function.
  },
);
```

- `input` is passed to the provider adapter. The current OpenAI adapter reads `input.message`.
- `fn` must return a promise containing the provider response.
- On success, the SDK extracts trace data and sends a successful trace.
- On failure, the SDK sends an error trace and rethrows the error.

### `TraceStatus`

The SDK exports the `TraceStatus` enum:

```typescript
import { TraceStatus } from '@centumtrace/sdk';

TraceStatus.SUCCESS;
TraceStatus.ERROR;
```

## OpenAI response expectations and cost calculation

The current OpenAI adapter reads these response fields:

- `model`
- `output_text`
- `usage.input_tokens`
- `usage.output_tokens`
- `usage.total_tokens`
- `usage.input_tokens_details.cached_tokens`
- `metadata`

Cost is calculated only for models with pricing configured in the SDK. For models without a configured price, the cost fields are returned as zero. Pricing can change; treat SDK cost values as estimates and verify them against your provider's current pricing.

The current built-in pricing entries are:

| Model | Input price per 1M tokens | Output price per 1M tokens |
| --- | ---: | ---: |
| `gpt-4` | $4.00 | $20.00 |
| `gpt-5.4-mini-2026-03-17` | $0.75 | $4.50 |

The SDK's current implementation does not yet apply the configured cached-input price separately.

## What gets sent

Each captured trace is sent to the Centum Trace API at:

```text
POST {baseUrl}/project/trace
```

The request uses your project API key as a Bearer token. Trace data can include:

- Trace ID, provider, and model
- Status and latency
- Start and end timestamps
- Input and output content
- Token counts and calculated costs
- Metadata
- Error type and error message (for failed calls)

Avoid placing passwords, API keys, personal data, or other sensitive information in prompts or metadata unless you have reviewed your data-handling requirements.

## License

MIT
