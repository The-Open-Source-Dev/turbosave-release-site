export const repository = 'https://github.com/The-Open-Source-Dev/TurboSave';
export const releases = `${repository}/releases`;

const windowsTag = 'desktop-v0.8.2';
const androidTag = 'android-v1.5.7';
const restrictedTag = 'android-v1.5.6';
const asset = (tag, filename) => `${releases}/download/${tag}/${filename}`;

export const windows = {
  version: '0.8.2',
  installer: asset(windowsTag, 'TurboSave-Desktop-0.8.2-setup.exe'),
  portable: asset(windowsTag, 'TurboSave-Desktop-0.8.2-portable.exe'),
  notes: `${releases}/tag/${windowsTag}`,
};

export const android = {
  version: '1.5.7',
  apk: asset(androidTag, 'TurboSave-Open-1.5.7.apk'),
  restricted: asset(restrictedTag, 'TurboSave-Restricted-1.5.6.apk'),
  notes: `${releases}/tag/${androidTag}`,
};
