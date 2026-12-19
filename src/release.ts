interface Release {
    // The codename covers the whole series.
    series: string
    // Website only, never in the OS.
    codename: string
    version: string
    // Unset for a final release.
    stage?: 'Alpha' | 'Beta'
    // False: the download buttons show as coming soon.
    available: boolean
    downloadUrl: string
    isoSize: string
    sha256?: string
}

export const release: Release = {
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 Alpha 2',
    stage: 'Alpha',
    available: true,
    downloadUrl:
        'https://github.com/scirocco-os/scirocco/releases/download/v13.0-alpha2/scirocco-13.0-alpha2-amd64.iso',
    isoSize: '1.6 GB',
    sha256: '0d2ec26a4d7042db831fc0ef3c00637f5eb0905e216ea5e484e86031a7e61488',
}
