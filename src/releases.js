export const repository = 'https://github.com/The-Open-Source-Dev/TurboSave';
export const releases = `${repository}/releases`;

const windowsTag = 'desktop-v0.8.3';
const androidTag = 'android-v1.5.8';
const asset = (tag, filename) => `${releases}/download/${tag}/${filename}`;

export const windows = {
  version: '0.8.3',
  installer: asset(windowsTag, 'TurboSave-Desktop-0.8.3-setup.exe'),
  portable: asset(windowsTag, 'TurboSave-Desktop-0.8.3-portable.exe'),
  notes: `${releases}/tag/${windowsTag}`,
};

export const android = {
  version: '1.5.8',
  apk: asset(androidTag, 'TurboSave-Open-1.5.8.apk'),
  restricted: asset(androidTag, 'TurboSave-Restricted-1.5.8.apk'),
  notes: `${releases}/tag/${androidTag}`,
};
