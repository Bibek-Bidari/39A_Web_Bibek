import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/config.js";

export function uploadpath(relativePath) {
    return path.join(UPLOAD_ROOT, relativePath);
}

export async function removeUpload(relativePath) {
    if (!relativePath) return;
    const fullPath = uploadpath(relativePath);
    if (!fullPath.startsWith(UPLOAD_ROOT+path.sep)) return;
    await fs.unlink(fullPath).catch(() => {});
}
