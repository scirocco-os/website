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
    version: '13.0 Alpha 1',
    codename: 'Torre Pali',
    available: true,
    // The ISO itself, so the button starts the download.
    downloadUrl:
        'https://github.com/scirocco-os/scirocco/releases/download/v13.0-alpha1/scirocco-13.0-alpha1-amd64.iso',
    isoSize: '1.6 GB',
    sha256: 'b631e94b41068c44d055188c001fddba86dbb12ce904183624029c489cedc63e',
}
