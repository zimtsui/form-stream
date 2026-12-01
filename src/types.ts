import type { MIMEType } from 'node:util';


export interface Entry {
    name: string;
    filename?: string;
    contentType?: MIMEType;
    chunks: ReadableStream<Uint8Array<ArrayBuffer>>;
}

export class FormSyntaxError extends SyntaxError {}
export class FormRangeError extends RangeError {}
export class FormTypeError extends TypeError {}
