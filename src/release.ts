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
    version: '13.0 Alpha 4',
    stage: 'Alpha',
    available: true,
    downloadUrl:
        'https://github.com/scirocco-os/scirocco/releases/download/v13.0-alpha4/scirocco-13.0-alpha4-amd64.iso',
    isoSize: '1.7 GB',
    sha256: '1bcd912e29ac863c0fe1a119db2a1aa35d58d7484c17932e7c70040f96e64d27',
}
