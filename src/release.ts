interface Release {
    version: string
    // Shown on the site only: the OS itself does not carry it.
    codename: string
    // False until the first ISO is out: the download buttons show as coming soon.
    available: boolean
    downloadUrl: string
    isoSize: string
    // SHA-256 of the ISO, shown under the download button once set.
    sha256?: string
}

// Current release: the header and hero download buttons read it, so a new
// release only changes this file.
export const release: Release = {
    version: '13.0 Alpha 2',
    codename: 'Torre Pali',
    available: true,
    // The ISO itself, so the button starts the download.
    downloadUrl:
        'https://github.com/scirocco-os/scirocco/releases/download/v13.0-alpha2/scirocco-13.0-alpha2-amd64.iso',
    isoSize: '1.6 GB',
    sha256: '0d2ec26a4d7042db831fc0ef3c00637f5eb0905e216ea5e484e86031a7e61488',
}
