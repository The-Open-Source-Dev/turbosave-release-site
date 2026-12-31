export const repository = 'https://github.com/The-Open-Source-Dev/TurboSave';
export const releases = `${repository}/releases`;

const windowsVersion = '0.8.4';
const windowsTag = `desktop-v${windowsVersion}`;
const androidTag = 'android-v1.5.8';
const asset = (tag, filename) => `${releases}/download/${tag}/${filename}`;

export const windows = {
  version: windowsVersion,
  installer: asset(windowsTag, `TurboSave-Desktop-${windowsVersion}-setup.exe`),
  portable: asset(windowsTag, `TurboSave-Desktop-${windowsVersion}-portable.exe`),
  notes: `${releases}/tag/${windowsTag}`,
};

export const android = {
  version: '1.5.8',
  apk: asset(androidTag, 'TurboSave-Open-1.5.8.apk'),
  restricted: asset(androidTag, 'TurboSave-Restricted-1.5.8.apk'),
  notes: `${releases}/tag/${androidTag}`,
};
