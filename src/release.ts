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
    version: '13.0 Alpha 3',
    stage: 'Alpha',
    available: true,
    downloadUrl:
        'https://github.com/scirocco-os/scirocco/releases/download/v13.0-alpha3/scirocco-13.0-alpha3-amd64.iso',
    isoSize: '1.7 GB',
    sha256: 'a2d3f251072ad2fa3c00f5a568fc5cba61c0bd96798556e8c4463193324dbefd',
}
