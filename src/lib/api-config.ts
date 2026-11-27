// Document/audio conversions use CloudConvert when CLOUDCONVERT_API_KEY is set,
// otherwise the Convert.FAST free tier. See src/app/api/convert/*/route.ts.

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export function validateFile(file: File, allowedTypes: string[]): { valid: boolean; error?: string } {
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit` };
  }
  
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (!allowedTypes.includes(ext)) {
    return { valid: false, error: `File type .${ext} is not allowed. Allowed: ${allowedTypes.join(', ')}` };
  }
  
  return { valid: true };
}

export function generateFileName(originalName: string, newExtension: string): string {
  const baseName = originalName.replace(/\.[^/.]+$/, '');
  return `${baseName}.${newExtension}`;
}