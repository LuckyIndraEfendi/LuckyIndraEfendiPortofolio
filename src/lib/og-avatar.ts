export async function getAvatarDataUrl() {
  const response = await fetch(new URL("../../public/me.jpg", import.meta.url));
  if (!response.ok) return undefined;

  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }

  return `data:image/jpeg;base64,${btoa(binary)}`;
}
