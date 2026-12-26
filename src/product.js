export const siteExamples = [
  { name: 'YouTube', domain: 'youtube.com', type: 'Video', detail: 'Public videos on Windows and Android Open. Windows also supports selecting videos from public playlists. Android Restricted excludes YouTube.' },
  { name: 'Instagram', domain: 'instagram.com', type: 'Social', detail: 'Public Reels and posts with accessible media. Some posts are unavailable even when they open in a browser.' },
  { name: 'TikTok', domain: 'tiktok.com', type: 'Social', detail: 'Public videos. Availability can vary by post and region.' },
  { name: 'Facebook', domain: 'facebook.com', type: 'Social', detail: 'Public video posts with accessible media.' },
  { name: 'X / Twitter', domain: 'x.com', type: 'Social', detail: 'Public posts with accessible media. Some posts require a sign-in.' },
  { name: 'Reddit', domain: 'reddit.com', type: 'Social', detail: 'Public video posts with a compatible format.' },
  { name: 'Vimeo', domain: 'vimeo.com', type: 'Video', detail: 'Videos where the owner permits downloads.' },
  { name: 'Dailymotion', domain: 'dailymotion.com', type: 'Video', detail: 'Public videos with a compatible format.' },
  { name: 'Streamable', domain: 'streamable.com', type: 'Video', detail: 'Public clips with an accessible file.' },
  { name: 'SoundCloud', domain: 'soundcloud.com', type: 'Audio', detail: 'Tracks where the artist permits downloading.' },
  { name: 'Bandcamp', domain: 'bandcamp.com', type: 'Audio', detail: 'Tracks with an artist-authorized download.' },
  { name: 'Direct media', domain: 'Public HTTPS file', type: 'Files', detail: 'A direct link to a supported media file you have permission to save.' },
];

export const platformDetails = {
  windows: {
    name: 'Windows',
    headline: 'A workspace for your downloads.',
    intro: 'Preview formats, line up multiple downloads, and decide exactly where your files go.',
    requirements: 'Windows 10 or 11 · x64',
    features: [
      ['Format and quality choices', 'Review video, audio, and thumbnail options before saving. Available choices depend on the source.'],
      ['Batch queue', 'Add multiple links and see their progress in Downloads. Pause and resume transfers when the source supports it.'],
      ['YouTube playlist selection', 'Preview a public playlist and pick the entries you want. Choose a shared video quality or MP3.'],
      ['Video Clipper', 'Save a selected section of supported media. Some streams cannot be trimmed.'],
      ['Save folders', 'Choose a destination for the current download or batch without changing your default folder.'],
      ['Duplicate checks', 'Look for a possible duplicate before committing to the full transfer.'],
    ],
  },
  android: {
    name: 'Android',
    headline: 'From your share menu to your library.',
    intro: 'Send a link to TurboSave, review the available formats, and play the saved file from your phone.',
    requirements: 'Android 7+ · ARM and ARM64',
    features: [
      ['Share or paste a link', 'Use Android’s share menu or paste the link on TurboSave’s home screen.'],
      ['Review before saving', 'Pick from the formats and qualities available for that link. Compatible adaptive MP4 transfers require Android 10 or newer.'],
      ['Local library', 'Find saved media and organize it into playlists in Open 1.5.7.'],
      ['Download location', 'In Open 1.5.7, choose a writable folder in Android Files under Settings → Downloads.'],
      ['Video Clipper', 'Trim compatible direct MP4 videos on Android 10 or newer.'],
      ['Edition-specific updates', 'From version 1.5.6, check for a newer build of your edition in Settings → About.'],
    ],
  },
};
