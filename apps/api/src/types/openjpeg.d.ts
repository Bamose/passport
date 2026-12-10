declare module '@cornerstonejs/codec-openjpeg/decodewasmjs' {
  type FrameInfo = {
    width: number;
    height: number;
    bitsPerSample: number;
    componentCount: number;
  };
  type J2KDecoder = {
    getEncodedBuffer(length: number): Uint8Array;
    getDecodedBuffer(): Uint8Array;
    decode(): void;
    getFrameInfo(): FrameInfo;
    delete(): void;
  };
  export type OpenJpegModule = { J2KDecoder: new () => J2KDecoder };
  const factory: (options: {
    print: (text: string) => void;
    printErr: (text: string) => void;
  }) => Promise<OpenJpegModule>;
  export default factory;
}
