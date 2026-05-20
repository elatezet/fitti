import type { PlatformAdapter } from './types';

/** Browser implementation: hidden file input + anchor download. */
export const webPlatform: PlatformAdapter = {
  name: 'web',

  pickFiles() {
    return new Promise<File[]>((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.multiple = true;
      input.onchange = () => {
        resolve(input.files ? Array.from(input.files) : []);
      };
      input.oncancel = () => resolve([]);
      input.click();
    });
  },

  async saveFile(blob, suggestedName) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = suggestedName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
};
