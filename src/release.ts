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
    version: '13.0',
    codename: 'Torre Pali',
    available: false,
    // Assumed location of the ISO until a real download URL exists.
    downloadUrl: 'https://github.com/scirocco-os/scirocco/releases/latest',
    isoSize: '[ISO SIZE]',
}
