interface Release {
    series: string
    // Website only, never in the OS.
    codename: string
    version: string
    stage?: 'Alpha' | 'Beta'
    available: boolean
    downloadUrl: string
    isoSize: string
    sha256?: string
}

export const release: Release = {
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 Alpha 5',
    stage: 'Alpha',
    available: true,
    downloadUrl:
        'https://github.com/scirocco-os/scirocco/releases/download/v13.0-alpha5/scirocco-13.0-alpha5-amd64.iso',
    isoSize: '1.8 GB',
    sha256: 'f3b60aa5f803d834e5eab69cf4e15411226eccc64d1b38f6356b7d67df9ed38b',
}
