import { describe, expect, it } from 'vitest'
import { createSharpTransformer, loadSharpModule } from '../../src/images/sharp.js'

// The optimal tier only: the WebAssembly tier reads the first frame, which is
// the degraded behaviour this file leaves alone.
const sharp = await loadSharpModule()

type SharpForTest = (
  input?: unknown,
  options?: unknown,
) => {
  png(): { toBuffer(): Promise<Buffer> }
  webp(options: unknown): { toBuffer(): Promise<Buffer> }
  metadata(): Promise<{ pages?: number; width?: number; pageHeight?: number }>
}

async function animatedWebp(): Promise<Uint8Array> {
  const make = sharp as unknown as SharpForTest
  const frames = await Promise.all(
    [
      { r: 200, g: 0, b: 0 },
      { r: 0, g: 200, b: 0 },
      { r: 0, g: 0, b: 200 },
    ].map((background) =>
      make({ create: { width: 800, height: 400, channels: 3, background } })
        .png()
        .toBuffer(),
    ),
  )
  return make(frames, { join: { animated: true } })
    .webp({ loop: 0, delay: [400, 400, 400] })
    .toBuffer()
}

async function framesOf(
  bytes: Uint8Array,
): Promise<{ pages: number; width: number; height: number }> {
  const described = await (sharp as unknown as SharpForTest)(bytes, { animated: true }).metadata()
  return {
    pages: described.pages ?? 1,
    width: described.width ?? 0,
    height: described.pageHeight ?? 0,
  }
}

describe.skipIf(sharp === null)('animated WebP variants — sharp', () => {
  it('keeps every frame of an animated WebP when a variant only resizes it', async () => {
    if (sharp === null) return
    const transformer = createSharpTransformer(sharp)
    const variant = await transformer.transform(await animatedWebp(), {
      crop: null,
      resize: { width: 400, height: 200 },
      format: 'webp',
      quality: 80,
    })
    expect(await framesOf(variant.bytes)).toEqual({ pages: 3, width: 400, height: 200 })
    // The size a theme writes in `width`/`height` is one frame's, not the strip's.
    expect({ width: variant.width, height: variant.height }).toEqual({ width: 400, height: 200 })
  })

  it('writes a still when the variant turns the picture, as the editor shows one frame', async () => {
    if (sharp === null) return
    const transformer = createSharpTransformer(sharp)
    const variant = await transformer.transform(await animatedWebp(), {
      crop: null,
      resize: null,
      rotate: 90,
      format: 'webp',
      quality: 80,
    })
    expect((await framesOf(variant.bytes)).pages).toBe(1)
  })

  it('writes a still when the variant changes the format to one without frames', async () => {
    if (sharp === null) return
    const transformer = createSharpTransformer(sharp)
    const variant = await transformer.transform(await animatedWebp(), {
      crop: null,
      resize: { width: 400, height: 200 },
      format: 'png',
      quality: 80,
    })
    expect(variant.format).toBe('png')
    expect(variant.width).toBe(400)
    expect(variant.height).toBe(200)
  })
})
