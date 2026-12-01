# form-stream

[![NPM Version](https://img.shields.io/npm/v/@zimtsui/form-stream?style=flat-square)](https://www.npmjs.com/package/@zimtsui/form-stream)

In Node.js, Form Stream parses a binary stream of `multipart/form-data` into streams of form entries.

## Examples

```ts
import * as FormStream from '@zimtsui/form-stream';
import * as StreamConsumers from 'node:stream/consumers';
import { MIMEType } from 'node:util';
import http from 'node:http';

export async function receive(request: Request): Promise<void> {
    const contentType = new MIMEType(request.headers.get('content-type')!);
    const options: FormStream.Options = { maxHeaderSize: http.maxHeaderSize };
    const entries = FormStream.parse(contentType, request.body!, options);
    for await (const entry of entries) {
        console.log(entry.name);
        if (entry.filename !== undefined) console.log(entry.filename);
        if (entry.contentType) console.log(entry.contentType);
        const blob = await StreamConsumers.blob(entry.chunks);
        console.log(blob.size);
    }
}
```

## Compromises

-   `Content-Type` in request and form entries are parsed by `MIMEType` from `node:util`, which may not fully comply with the relative RFC.
<!-- -   请求的 `Content-Type` 仅支持 `multipart/form-data`，不支持 `multipart/mixed`。 -->
-   `name` or `filename` in the `Content-Disposition` of form entries do not support parameter continuation.
-   Only ASCII is supported as the form charset.
-   decoding and unescaping comply with HTML rules instead of RFC 7578/5322 rules.

## [Gotchas of multipart/form-data](./GOTCHAS.md)
