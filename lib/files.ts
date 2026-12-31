// Uploaded files are saved in localStorage as text (data URLs).
// Every report file has its own key, so the main data stays small.

const FILE_KEY = "pli-file-";
const MAX_PDF_SIZE = 500 * 1024; // 500 KB

export const IMAGE_TYPES = "image/jpeg,image/png,image/webp";
export const REPORT_TYPES = IMAGE_TYPES + ",application/pdf";

// Returns false when the storage is full
export function saveFile(id: string, dataUrl: string) {
  try {
    localStorage.setItem(FILE_KEY + id, dataUrl);
    return true;
  } catch {
    return false;
  }
}

export function getFile(id: string) {
  return localStorage.getItem(FILE_KEY + id);
}

export function deleteFile(id: string) {
  localStorage.removeItem(FILE_KEY + id);
}

export function downloadFile(url: string, fileName: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
}

function readFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("The file could not be read"));
    reader.readAsDataURL(file);
  });
}

// Makes the image smaller and converts it to JPG
export async function shrinkImage(file: File, maxSize: number) {
  if (!IMAGE_TYPES.split(",").includes(file.type)) {
    throw new Error("Please choose a JPG, PNG or WEBP image");
  }

  const image = new Image();
  image.src = await readFile(file);
  try {
    await image.decode();
  } catch {
    throw new Error("This image could not be opened");
  }

  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));

  const context = canvas.getContext("2d");
  if (!context) throw new Error("This image could not be opened");
  // White background, because JPG has no transparency
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  return canvas.toDataURL("image/jpeg", 0.75);
}

// Checks a report file and prepares it for saving
export async function prepareReportFile(file: File) {
  if (file.type === "application/pdf") {
    if (file.size > MAX_PDF_SIZE) {
      throw new Error("The PDF is too big. The limit is 500 KB");
    }
    return {
      dataUrl: await readFile(file),
      fileName: file.name,
      fileType: file.type,
    };
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose a JPG, PNG, WEBP or PDF file");
  }

  return {
    dataUrl: await shrinkImage(file, 1400),
    fileName: file.name.replace(/\.[^.]+$/, "") + ".jpg",
    fileType: "image/jpeg",
  };
}
