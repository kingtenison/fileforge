import type { Tool, ToolCategory, ToolEngine, ToolSeo } from './types';
import { TOOL_SEO } from './tool-seo';

export const toolColors: Record<string, { light: string; dark: string; gradient: string }> = {
  purple: { light: 'rgba(139, 92, 246, 0.3)', dark: '#7c3aed', gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' },
  orange: { light: 'rgba(249, 115, 22, 0.3)', dark: '#ea580c', gradient: 'linear-gradient(135deg, #f97316, #ea580c)' },
  pink: { light: 'rgba(236, 72, 153, 0.3)', dark: '#db2777', gradient: 'linear-gradient(135deg, #ec4899, #db2777)' },
  cyan: { light: 'rgba(6, 182, 212, 0.3)', dark: '#0891b2', gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)' },
  green: { light: 'rgba(16, 185, 129, 0.3)', dark: '#059669', gradient: 'linear-gradient(135deg, #10b981, #059669)' },
  blue: { light: 'rgba(59, 130, 246, 0.3)', dark: '#2563eb', gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)' },
  red: { light: 'rgba(239, 68, 68, 0.3)', dark: '#dc2626', gradient: 'linear-gradient(135deg, #ef4444, #dc2626)' },
  yellow: { light: 'rgba(234, 179, 8, 0.3)', dark: '#ca8a04', gradient: 'linear-gradient(135deg, #eab308, #ca8a04)' },
  emerald: { light: 'rgba(16, 185, 129, 0.3)', dark: '#059669', gradient: 'linear-gradient(135deg, #10b981, #059669)' },
  violet: { light: 'rgba(139, 92, 246, 0.3)', dark: '#7c3aed', gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' },
  indigo: { light: 'rgba(99, 102, 241, 0.3)', dark: '#4f46e5', gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)' },
  teal: { light: 'rgba(20, 184, 166, 0.3)', dark: '#0d9488', gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)' },
};

const IMAGE = '/api/convert';
const DOCUMENT = '/api/convert/document';
const MEDIA = '/api/convert/media';

export interface CategoryInfo {
  slug: ToolCategory;
  name: string;
  title: string;
  description: string;
  intro: string;
  choose: string[];
  faqs: { question: string; answer: string }[];
}

/** Category hubs: real landing pages for the head terms, not homepage anchors. */
export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'image',
    name: 'Image Converters',
    title: 'Free Online Image Converter — Compress, Resize & Convert',
    description: 'Compress, resize and convert JPG, PNG and WebP images online. All image tools run in your browser, so your photos are never uploaded.',
    intro: 'FileForge image tools run entirely in your browser using the Canvas API and an on-device AI model. That means instant results, no upload queue and no copy of your photos on a server. Whether you need a smaller file, exact pixel dimensions, a modern format or a transparent background, there is a dedicated tool below.',
    choose: [
      'Need a smaller upload? Use Image Compress and set the quality slider.',
      'Need exact dimensions for a social post or form? Use Image Resize.',
      'Need a modern, lightweight website asset? Convert to WebP.',
      'Need a cut-out or logo with no background? Use Background Eraser.',
    ],
    faqs: [
      { question: 'Are image conversions really private?', answer: 'Yes. Every image tool on this page processes files locally in your browser. The image is never sent to a server.' },
      { question: 'What is the maximum image size?', answer: 'Each file can be up to 50MB. Very large images may take a moment longer to decode in the browser.' },
      { question: 'Which formats are supported?', answer: 'Inputs include JPG, JPEG, PNG, WebP and GIF. Outputs include JPG, PNG and WebP, plus PDF for the Image to PDF tool.' },
    ],
  },
  {
    slug: 'pdf',
    name: 'PDF Converters',
    title: 'Free Online PDF Converter — Merge, Split, Compress & Convert',
    description: 'Merge, split, compress and convert PDFs online for free. Browser-based tools keep confidential documents on your device — no signup, no watermark.',
    intro: 'PDF is the format most documents are shared in, and it is also the one people most often need to rearrange. FileForge uses PDF.js and pdf-lib to merge, split, compress and render PDF pages directly in your browser. Your document stays on your device throughout.',
    choose: [
      'Need one document from many? Merge PDF keeps every page in order.',
      'Need only a few pages? Split PDF extracts a page or range.',
      'Need to meet an attachment limit? Try Compress PDF first.',
      'Need a page as an image? PDF to JPG or PDF to PNG exports it.',
    ],
    faqs: [
      { question: 'Do PDF tools upload my document?', answer: 'No. Merging, splitting, compressing and page extraction all run locally in your browser.' },
      { question: 'Can I merge different page sizes?', answer: 'Yes. Pages are appended in the order you add them and keep their original dimensions.' },
      { question: 'Is there a page limit?', answer: 'There is no fixed page count. The practical limit is your device memory and the 50MB per-file size cap.' },
    ],
  },
  {
    slug: 'document',
    name: 'Document Converters',
    title: 'Free Online Document Converter — Word, Excel, PPT & PDF',
    description: 'Convert Word, Excel, PowerPoint and text files to PDF, or PDF back to Word. Fast, secure conversion with no account and a 50MB file limit.',
    intro: 'Document conversion needs to preserve layout, fonts and tables, so FileForge sends these files over HTTPS to a conversion provider rather than rebuilding them in the browser. Nothing is retained by FileForge after the job finishes. Text to PDF is the exception and runs locally.',
    choose: [
      'Sending a finished document? Word, Excel or PPT to PDF locks the layout.',
      'Need to edit a PDF? PDF to Word returns an editable DOCX.',
      'Have plain text? Text to PDF runs privately in your browser.',
    ],
    faqs: [
      { question: 'Is formatting preserved?', answer: 'Layout, fonts, tables and images are preserved as closely as the source format allows. Complex documents may shift slightly.' },
      { question: 'Are my documents stored?', answer: 'FileForge does not store your documents. Files are transferred over HTTPS to the conversion provider and are not retained by FileForge.' },
      { question: 'What is the file size limit?', answer: '50MB per file. Split large documents before converting if you hit that limit.' },
    ],
  },
  {
    slug: 'video',
    name: 'Video Converters',
    title: 'Free Online Video Converter — MP4, WebM, MOV, AVI & MKV',
    description: 'Convert MP4, WebM, AVI, MOV and MKV videos in your browser with FFmpeg. No upload, no watermark and no software to install.',
    intro: 'Video conversion traditionally means uploading a large file to a server. FileForge instead runs FFmpeg as WebAssembly inside your browser. The first conversion downloads the engine (about 30MB) and caches it; after that, encoding happens locally with no upload.',
    choose: [
      'Need a file that plays everywhere? Convert to MP4 (H.264).',
      'Need a smaller file for a website? Convert to WebM.',
      'Have an old AVI or MOV? Convert it to a modern, widely supported format.',
    ],
    faqs: [
      { question: 'Why does the first conversion take longer?', answer: 'The browser downloads the FFmpeg engine once, roughly 30MB. It is cached for later conversions on the same device.' },
      { question: 'Is the video uploaded?', answer: 'No. Encoding happens in your browser. Your video never leaves your device.' },
      { question: 'Which conversions are available?', answer: 'MP4 to WebM, WebM to MP4, AVI to MP4, MOV to MP4 and MKV to WebM.' },
    ],
  },
  {
    slug: 'audio',
    name: 'Audio Converters',
    title: 'Free Online Audio Converter — MP3, WAV, M4A, AAC & OGG',
    description: 'Convert MP3, WAV, M4A, AAC and OGG audio online, or extract MP3 from video. Free, secure and limited to 50MB per file.',
    intro: 'Audio files are encoded for different devices and platforms. FileForge converts between the common formats through a secure HTTPS conversion service and extracts audio from video with the same pipeline. Files are not retained by FileForge after conversion.',
    choose: [
      'Need maximum compatibility? Convert to MP3.',
      'Need uncompressed audio for editing? Convert to WAV.',
      'Have an Apple M4A file? Convert it to MP3 for other devices.',
      'Want the soundtrack from a video? Use Video to MP3.',
    ],
    faqs: [
      { question: 'Does conversion change sound quality?', answer: 'Lossy formats such as MP3 and AAC re-encode the audio, so some quality is lost. Converting to WAV preserves the decoded audio without further lossy compression.' },
      { question: 'Can I extract audio from video?', answer: 'Yes. Video to MP3 accepts MP4, AVI, MOV, MKV and WebM files.' },
      { question: 'Is there a file size limit?', answer: '50MB per file. Long recordings may exceed that limit.' },
    ],
  },
];

export const TOOLS: Tool[] = [
  // ── Image Converters (8) ──────────────────────────────────────────────
  {
    id: 'image-compress', name: 'Image Compress', label: 'Squeeze',
    description: 'Reduce image file size by up to 80% while maintaining visual quality. Supports JPG, PNG, WebP, and GIF with adjustable compression levels — processed entirely in your browser.',
    icon: 'compress', inputFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'], outputFormat: 'jpg',
    category: 'image', apiEndpoint: IMAGE, color: 'purple', engine: 'image', option: 'quality', popular: true,
  },
  {
    id: 'image-resize', name: 'Image Resize', label: 'Resize',
    description: 'Resize images to exact pixel dimensions for social media, websites, and apps. Enter a custom width and height — fast, private, and processed in your browser.',
    icon: 'image-resize', inputFormats: ['jpg', 'jpeg', 'png', 'webp'], outputFormat: 'jpg',
    category: 'image', apiEndpoint: IMAGE, color: 'teal', engine: 'image-resize', option: 'dimensions', popular: true,
  },
  {
    id: 'jpg-to-webp', name: 'JPG to WebP', label: 'Compress',
    description: 'Convert JPG images to WebP format for 25-34% smaller file sizes with identical quality. Ideal for web optimization and faster page loads. No server upload needed.',
    icon: 'jpg-webp', inputFormats: ['jpg', 'jpeg'], outputFormat: 'webp',
    category: 'image', apiEndpoint: IMAGE, color: 'orange', engine: 'image', popular: true,
  },
  {
    id: 'webp-to-jpg', name: 'WebP to JPG', label: 'Expand',
    description: "Convert WebP images to universally compatible JPG format. Perfect for sharing on platforms that don't support WebP or for editing in legacy software. Browser-based, zero uploads.",
    icon: 'webp-jpg', inputFormats: ['webp'], outputFormat: 'jpg',
    category: 'image', apiEndpoint: IMAGE, color: 'pink', engine: 'image', popular: true,
  },
  {
    id: 'png-to-jpg', name: 'PNG to JPG', label: 'Transform',
    description: 'Convert PNG images to JPG with adjustable quality settings. Reduces file size significantly by removing transparency. All processing happens locally in your browser.',
    icon: 'png-jpg', inputFormats: ['png'], outputFormat: 'jpg',
    category: 'image', apiEndpoint: IMAGE, color: 'cyan', engine: 'image', option: 'quality',
  },
  {
    id: 'jpg-to-png', name: 'JPG to PNG', label: 'Convert',
    description: 'Convert JPG images to PNG format with lossless quality and transparency support. Perfect for graphics, logos, and images that need alpha channels. Client-side processing.',
    icon: 'jpg-png', inputFormats: ['jpg', 'jpeg'], outputFormat: 'png',
    category: 'image', apiEndpoint: IMAGE, color: 'green', engine: 'image',
  },
  {
    id: 'png-to-webp', name: 'PNG to WebP', label: 'Optimize',
    description: 'Convert PNG to WebP for modern web optimization. Achieve smaller file sizes with superior compression while retaining lossless quality. Zero server uploads.',
    icon: 'png-webp', inputFormats: ['png'], outputFormat: 'webp',
    category: 'image', apiEndpoint: IMAGE, color: 'blue', engine: 'image',
  },
  {
    id: 'background-eraser', name: 'Background Eraser', label: 'Remove',
    description: 'Remove backgrounds from images automatically using AI-powered detection. Outputs transparent PNG files. Works with JPG, PNG, and WebP — processed entirely in your browser for total privacy.',
    icon: 'eraser', inputFormats: ['jpg', 'jpeg', 'png', 'webp'], outputFormat: 'png',
    category: 'image', apiEndpoint: '/api/remove-bg', color: 'violet', engine: 'remove-bg', popular: true,
  },

  // ── PDF Converters (9) — new, high-demand tools ──────────────────────
  {
    id: 'image-to-pdf', name: 'Image to PDF', label: 'Combine',
    description: 'Convert one or more JPG, PNG, WebP or GIF images into a single PDF document. Add photos in any order, then download a clean PDF — all in your browser.',
    icon: 'image-pdf', inputFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'], outputFormat: 'pdf',
    category: 'pdf', apiEndpoint: IMAGE, color: 'red', engine: 'images-to-pdf', multiFile: true, popular: true,
  },
  {
    id: 'jpg-to-pdf', name: 'JPG to PDF', label: 'Convert',
    description: 'Turn one or more JPG photos into a PDF document instantly. Free, private, browser-based, and no watermark.',
    icon: 'image-pdf', inputFormats: ['jpg', 'jpeg'], outputFormat: 'pdf',
    category: 'pdf', apiEndpoint: IMAGE, color: 'orange', engine: 'images-to-pdf', multiFile: true, popular: true,
  },
  {
    id: 'png-to-pdf', name: 'PNG to PDF', label: 'Convert',
    description: 'Convert PNG images to a PDF file while keeping lossless quality and transparency. Works with multiple images in one browser-based conversion.',
    icon: 'image-pdf', inputFormats: ['png'], outputFormat: 'pdf',
    category: 'pdf', apiEndpoint: IMAGE, color: 'blue', engine: 'images-to-pdf', multiFile: true,
  },
  {
    id: 'webp-to-pdf', name: 'WebP to PDF', label: 'Convert',
    description: 'Convert WebP images into a universally readable PDF document. Combine multiple WebP files into one PDF, privately in your browser.',
    icon: 'image-pdf', inputFormats: ['webp'], outputFormat: 'pdf',
    category: 'pdf', apiEndpoint: IMAGE, color: 'orange', engine: 'images-to-pdf', multiFile: true,
  },
  {
    id: 'pdf-to-jpg', name: 'PDF to JPG', label: 'Extract',
    description: 'Extract any page from a PDF and save it as a high-quality JPG image. Choose the page number, convert locally, and download instantly.',
    icon: 'pdf-image', inputFormats: ['pdf'], outputFormat: 'jpg',
    category: 'pdf', apiEndpoint: IMAGE, color: 'pink', engine: 'pdf-to-image', option: 'page', popular: true,
  },
  {
    id: 'pdf-to-png', name: 'PDF to PNG', label: 'Extract',
    description: 'Export a PDF page as a lossless PNG image. Ideal for screenshots, presentations, and graphics that need crisp detail.',
    icon: 'pdf-image', inputFormats: ['pdf'], outputFormat: 'png',
    category: 'pdf', apiEndpoint: IMAGE, color: 'cyan', engine: 'pdf-to-image', option: 'page', popular: true,
  },
  {
    id: 'pdf-merge', name: 'Merge PDF', label: 'Combine',
    description: 'Combine multiple PDF files into one document in a single click. Preserve page order and quality — entirely in your browser.',
    icon: 'pdf-merge', inputFormats: ['pdf'], outputFormat: 'pdf',
    category: 'pdf', apiEndpoint: IMAGE, color: 'indigo', engine: 'pdf-merge', multiFile: true, popular: true,
  },
  {
    id: 'pdf-split', name: 'Split PDF', label: 'Extract',
    description: 'Extract selected pages from a PDF into a new file. Enter a page number or range such as 1-3 and download only what you need.',
    icon: 'pdf-split', inputFormats: ['pdf'], outputFormat: 'pdf',
    category: 'pdf', apiEndpoint: IMAGE, color: 'violet', engine: 'pdf-split', option: 'pages', popular: true,
  },
  {
    id: 'pdf-compress', name: 'Compress PDF', label: 'Shrink',
    description: 'Reduce PDF file size by rebuilding object streams and removing redundant data. Fast, private, browser-based PDF optimization.',
    icon: 'pdf-compress', inputFormats: ['pdf'], outputFormat: 'pdf',
    category: 'pdf', apiEndpoint: IMAGE, color: 'green', engine: 'pdf-compress', popular: true,
  },

  // ── Document Converters (5) ───────────────────────────────────────────
  {
    id: 'word-to-pdf', name: 'Word to PDF', label: 'Export',
    description: 'Convert Word documents (DOC, DOCX) to PDF format with preserved formatting, fonts, and layout. Secure conversion with automatic file deletion after processing.',
    icon: 'word-pdf', inputFormats: ['doc', 'docx'], outputFormat: 'pdf',
    category: 'document', apiEndpoint: DOCUMENT, color: 'blue', engine: 'document', popular: true,
  },
  {
    id: 'pdf-to-word', name: 'PDF to Word', label: 'Extract',
    description: 'Convert PDF documents to fully editable Word files (DOCX). Preserves text, images, tables, and formatting for easy modification.',
    icon: 'pdf-word', inputFormats: ['pdf'], outputFormat: 'docx',
    category: 'document', apiEndpoint: DOCUMENT, color: 'indigo', engine: 'document', popular: true,
  },
  {
    id: 'excel-to-pdf', name: 'Excel to PDF', label: 'Table',
    description: 'Convert Excel spreadsheets (XLS, XLSX) to PDF documents with accurate table formatting, charts, and cell styling.',
    icon: 'excel-pdf', inputFormats: ['xls', 'xlsx'], outputFormat: 'pdf',
    category: 'document', apiEndpoint: DOCUMENT, color: 'green', engine: 'document',
  },
  {
    id: 'ppt-to-pdf', name: 'PPT to PDF', label: 'Slide',
    description: 'Convert PowerPoint presentations (PPT, PPTX) to PDF format while preserving slide layouts, images, and graphics as static pages.',
    icon: 'ppt-pdf', inputFormats: ['ppt', 'pptx'], outputFormat: 'pdf',
    category: 'document', apiEndpoint: DOCUMENT, color: 'red', engine: 'document',
  },
  {
    id: 'txt-to-pdf', name: 'Text to PDF', label: 'Write',
    description: 'Convert plain text files to a clean, readable PDF document with automatic page breaks. Runs in your browser — no upload needed.',
    icon: 'txt-pdf', inputFormats: ['txt'], outputFormat: 'pdf',
    category: 'document', apiEndpoint: DOCUMENT, color: 'teal', engine: 'text-to-pdf',
  },

  // ── Video Converters (5) ──────────────────────────────────────────────
  {
    id: 'mp4-to-webm', name: 'MP4 to WebM', label: 'Stream',
    description: 'Convert MP4 videos to WebM format for smaller, streaming-friendly files. WebM offers better compression for web playback.',
    icon: 'mp4-webm', inputFormats: ['mp4'], outputFormat: 'webm',
    category: 'video', apiEndpoint: MEDIA, color: 'cyan', engine: 'media',
  },
  {
    id: 'webm-to-mp4', name: 'WebM to MP4', label: 'Compatibility',
    description: 'Convert WebM videos to MP4 (H.264) for maximum compatibility with phones, social platforms, and video editors.',
    icon: 'video-convert', inputFormats: ['webm'], outputFormat: 'mp4',
    category: 'video', apiEndpoint: MEDIA, color: 'cyan', engine: 'media',
  },
  {
    id: 'avi-to-mp4', name: 'AVI to MP4', label: 'Modernize',
    description: 'Convert legacy AVI video files to modern MP4 format with H.264 encoding. Better compression, wider compatibility, and smaller file sizes.',
    icon: 'video-convert', inputFormats: ['avi'], outputFormat: 'mp4',
    category: 'video', apiEndpoint: MEDIA, color: 'orange', engine: 'media',
  },
  {
    id: 'mov-to-mp4', name: 'MOV to MP4', label: 'Convert',
    description: 'Convert Apple QuickTime MOV files to universally compatible MP4 format. Maintains video quality while improving compatibility across all devices.',
    icon: 'video-convert', inputFormats: ['mov'], outputFormat: 'mp4',
    category: 'video', apiEndpoint: MEDIA, color: 'pink', engine: 'media',
  },
  {
    id: 'mkv-to-webm', name: 'MKV to WebM', label: 'Streamline',
    description: 'Convert MKV Matroska video files to WebM format optimized for web streaming. Reduces file size while maintaining quality.',
    icon: 'video-convert', inputFormats: ['mkv'], outputFormat: 'webm',
    category: 'video', apiEndpoint: MEDIA, color: 'violet', engine: 'media',
  },

  // ── Audio Converters (6) ──────────────────────────────────────────────
  {
    id: 'mp3-to-wav', name: 'MP3 to WAV', label: 'Quality',
    description: 'Convert compressed MP3 audio to uncompressed WAV format for maximum audio quality. Ideal for audio editing, mastering, and production.',
    icon: 'audio-convert', inputFormats: ['mp3'], outputFormat: 'wav',
    category: 'audio', apiEndpoint: MEDIA, color: 'green', engine: 'media',
  },
  {
    id: 'wav-to-mp3', name: 'WAV to MP3', label: 'Compact',
    description: 'Convert uncompressed WAV audio files to space-saving MP3 format with configurable bitrate. Reduces file size by up to 90%.',
    icon: 'audio-convert', inputFormats: ['wav'], outputFormat: 'mp3',
    category: 'audio', apiEndpoint: MEDIA, color: 'blue', engine: 'media',
  },
  {
    id: 'm4a-to-mp3', name: 'M4A to MP3', label: 'Universal',
    description: 'Convert Apple M4A audio to MP3 for universal playback on any device, car stereo, or music app.',
    icon: 'audio-convert', inputFormats: ['m4a'], outputFormat: 'mp3',
    category: 'audio', apiEndpoint: MEDIA, color: 'amber', engine: 'media', popular: true,
  },
  {
    id: 'mp3-to-aac', name: 'MP3 to AAC', label: 'Upgrade',
    description: 'Convert MP3 audio to AAC format for better sound quality at equivalent bitrates. AAC is the standard for Apple Music, YouTube, and streaming.',
    icon: 'audio-convert', inputFormats: ['mp3'], outputFormat: 'aac',
    category: 'audio', apiEndpoint: MEDIA, color: 'fuchsia', engine: 'media',
  },
  {
    id: 'mp3-to-ogg', name: 'MP3 to OGG', label: 'Open',
    description: 'Convert MP3 audio to free and open OGG Vorbis format. No licensing fees and wide support in open-source media players and games.',
    icon: 'audio-convert', inputFormats: ['mp3'], outputFormat: 'ogg',
    category: 'audio', apiEndpoint: MEDIA, color: 'amber', engine: 'media',
  },
  {
    id: 'mp4-to-mp3', name: 'Video to MP3', label: 'Extract',
    description: 'Extract audio tracks from video files (MP4, AVI, MOV, MKV, WebM) and save as high-quality MP3. Perfect for music, podcasts, or lectures.',
    icon: 'video-mp3', inputFormats: ['mp4', 'avi', 'mov', 'mkv', 'webm'], outputFormat: 'mp3',
    category: 'audio', apiEndpoint: MEDIA, color: 'rose', engine: 'media', popular: true,
  },
];

export function getToolById(id: string): Tool | undefined {
  return TOOLS.find((tool) => tool.id === id);
}

export function getToolsByCategory(category: Tool['category']): Tool[] {
  return TOOLS.filter((tool) => tool.category === category);
}

export function getPopularTools(limit: number = 8): Tool[] {
  return TOOLS.filter((tool) => tool.popular).slice(0, limit);
}

export function getRelatedTools(tool: Tool, limit: number = 6): Tool[] {
  const explicit = (getToolSeo(tool).related || [])
    .map((id) => getToolById(id))
    .filter((t): t is Tool => Boolean(t) && t!.id !== tool.id);
  const sameCategory = TOOLS.filter((t) => t.id !== tool.id && t.category === tool.category);
  const popularOthers = TOOLS.filter((t) => t.id !== tool.id && t.popular && t.category !== tool.category);
  const seen = new Set<string>();
  return [...explicit, ...sameCategory, ...popularOthers]
    .filter((t) => {
      if (seen.has(t.id)) return false;
      seen.add(t.id);
      return true;
    })
    .slice(0, limit);
}

const CLIENT_ENGINES: ToolEngine[] = ['image', 'remove-bg', 'images-to-pdf', 'pdf-to-image', 'pdf-merge', 'pdf-split', 'pdf-compress', 'image-resize', 'text-to-pdf'];

export function isClientSide(tool: Tool): boolean {
  return CLIENT_ENGINES.includes(tool.engine);
}

/**
 * Returns the hand-written, page-specific copy for a tool.
 * Every tool in TOOLS has an entry in TOOL_SEO; the fallback only exists so a
 * newly added tool can never silently inherit the same FAQs as 32 other pages.
 */
export function getToolSeo(tool: Tool): ToolSeo {
  const curated = TOOL_SEO[tool.id];
  if (curated) return curated;

  const from = tool.inputFormats.map((f) => f.toUpperCase()).join('/');
  const to = tool.outputFormat.toUpperCase();
  const local = isClientSide(tool) || tool.category === 'video';

  return {
    title: `${tool.name} — Free Online ${from} to ${to} Converter`,
    h1: `Convert ${from} to ${to} Online`,
    primaryKeyword: tool.name.toLowerCase(),
    description: `${tool.description} Free, fast and private — no signup required.`,
    keywords: [tool.name.toLowerCase(), `${from.toLowerCase()} to ${to.toLowerCase()}`],
    intro: `FileForge's ${tool.name} tool converts ${from} files to ${to} for free, with no account or watermark. Max file size 50MB per file.`,
    steps: [
      { name: 'Add your file', text: `Choose a ${from} file to begin.` },
      { name: 'Convert', text: local ? 'The conversion runs in your browser.' : 'The file is converted over a secure connection.' },
      { name: 'Download', text: `Your ${to} file is ready with no watermark.` },
    ],
    benefits: [
      { title: 'Free to use', text: 'No subscription or signup is required.' },
      { title: local ? 'Private by design' : 'Secure processing', text: local ? 'Your file stays on your device.' : 'Your file is sent over HTTPS and is not retained by FileForge.' },
      { title: 'No software to install', text: 'Works in any modern browser.' },
    ],
    faqs: [
      { question: `How do I use ${tool.name}?`, answer: `Add your file, convert it, and download the ${to} result.` },
      { question: `Is ${tool.name} free?`, answer: 'Yes. FileForge tools are free with no signup.' },
    ],
    useCases: [`Converting ${from} files for everyday use`, `Preparing ${to} files for sharing`],
    detail: { title: `About ${tool.name}`, text: `FileForge converts ${from} files to ${to} without installing software.` },
  };
}
