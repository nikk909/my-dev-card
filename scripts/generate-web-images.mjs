import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const INPUT_DIR = path.join(ROOT, 'data/awards/原图')
const OUTPUT_DIR = path.join(ROOT, 'data/awards/模糊图')

const MAX_WIDTH = 800
const JPEG_QUALITY = 80
const WATERMARK_TEXT = '仅供在线展示 Yue Ma'
const WATERMARK_OPACITY = 0.22
const WATERMARK_FONT_SIZE = 28

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png', '.webp'])

function buildWatermarkSvg(width, height) {
  const stepX = 320
  const stepY = 180
  let tiles = ''
  for (let y = -height; y < height * 2; y += stepY) {
    for (let x = -width; x < width * 2; x += stepX) {
      tiles += `
        <text
          x="${x}"
          y="${y}"
          fill="rgba(80,80,80,${WATERMARK_OPACITY})"
          font-size="${WATERMARK_FONT_SIZE}"
          font-family="Arial, Helvetica, sans-serif"
          transform="rotate(-24 ${x} ${y})"
        >${WATERMARK_TEXT}</text>`
    }
  }

  return Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      ${tiles}
    </svg>
  `)
}

async function processOne(fileName) {
  const inputPath = path.join(INPUT_DIR, fileName)
  const outputPath = path.join(OUTPUT_DIR, fileName.replace(/\.(png|webp)$/i, '.jpg'))

  const resizedBuffer = await sharp(inputPath)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .toBuffer()

  const meta = await sharp(resizedBuffer).metadata()
  const width = meta.width ?? MAX_WIDTH
  const height = meta.height ?? Math.round(MAX_WIDTH * 1.4)

  const watermark = buildWatermarkSvg(width, height)

  await sharp(resizedBuffer)
    .composite([{ input: watermark, top: 0, left: 0 }])
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toFile(outputPath)

  const { size } = await fs.stat(outputPath)
  console.log(`✓ ${fileName} → 模糊图/${path.basename(outputPath)} (${Math.round(size / 1024)} KB, ${width}×${height})`)
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true })

  let entries
  try {
    entries = await fs.readdir(INPUT_DIR)
  } catch {
    console.error(`找不到原图目录: ${INPUT_DIR}`)
    console.error('请先创建 data/awards/原图/ 并放入证书图片')
    process.exit(1)
  }

  const images = entries.filter((name) => SUPPORTED.has(path.extname(name).toLowerCase()))
  if (images.length === 0) {
    console.warn('原图目录中没有可处理的图片')
    return
  }

  for (const name of images) {
    await processOne(name)
  }

  console.log(`\n完成：共处理 ${images.length} 张 → ${OUTPUT_DIR}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
