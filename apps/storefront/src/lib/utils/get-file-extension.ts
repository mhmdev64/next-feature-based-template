export function getFileExtension(file: string | File): string | null {
  let fileName: string;

  if (file instanceof File) fileName = file.name;
  else fileName = file;

  if (!fileName) return null;

  const extension = fileName.split(".").pop()?.split("?")[0];
  return extension ? `.${extension.toLowerCase()}` : null;
}
