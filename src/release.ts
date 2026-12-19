interface Release {
    // The major release the codename belongs to: every 13.x, alphas and betas included.
    series: string
    // Shown on the site only: the OS itself does not carry it.
    codename: string
    version: string
    // Set while the series is not final: the hero says so and warns against everyday use.
    stage?: 'Alpha' | 'Beta'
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
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 Alpha 2',
    stage: 'Alpha',
    available: true,
    // The ISO itself, so the button starts the download.
    downloadUrl:
        'https://github.com/scirocco-os/scirocco/releases/download/v13.0-alpha2/scirocco-13.0-alpha2-amd64.iso',
    isoSize: '1.6 GB',
    sha256: '0d2ec26a4d7042db831fc0ef3c00637f5eb0905e216ea5e484e86031a7e61488',
}
