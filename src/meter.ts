

/**
 * @throws {@link meter.Options#StreamSizeError}
 */
export type MeterTransformStream = TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>;

export function meter(
    limit: number,
    { StreamSizeError = meter.StreamSizeErrorConstructor.defau1t }: meter.Options = {},
): MeterTransformStream {
    let size = 0;
    return new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
        transform(chunk, controller) {
            size += chunk.byteLength;
            if (size <= limit)
                controller.enqueue(chunk);
            else
                throw new StreamSizeError(`Stream is required to be at most ${limit} bytes.`);
        },
    });
}

export namespace meter {
    export interface Options {
        StreamSizeError?: StreamSizeErrorConstructor;
    }

    export interface StreamSizeErrorConstructor {
        new (...args: ConstructorParameters<typeof RangeError>): RangeError;
    }
    export namespace StreamSizeErrorConstructor {
        export class defau1t extends RangeError {}
    }
}
