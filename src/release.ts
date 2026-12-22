type Architecture = 'amd64' | 'arm64'

interface ReleaseImage {
    architecture: Architecture
    label: string
    platform: string
    url: string
    size: string
    sha256: string
}

interface Release {
    series: string
    // Website only, never in the OS.
    codename: string
    version: string
    stage?: 'Alpha' | 'Beta'
    // The first image is the default choice.
    images: ReleaseImage[]
    checksumsUrl: string
    notesUrl: string
    allReleasesUrl: string
}

export const repositoryUrl = 'https://github.com/scirocco-os/scirocco'

const releaseUrl = `${repositoryUrl}/releases/download/v13.0-alpha7`

export const release: Release = {
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 Alpha 7',
    stage: 'Alpha',
    images: [
        {
            architecture: 'amd64',
            label: 'x86-64',
            platform: '64-bit PC',
            url: `${releaseUrl}/scirocco-13.0-alpha7-amd64.iso`,
            size: '1.8 GB',
            sha256: '94301474ce3853610cb1dfd006b550fa2d15fffad0ae658b7863a666881e58e7',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            url: `${releaseUrl}/scirocco-13.0-alpha7-arm64.iso`,
            size: '1.6 GB',
            sha256: '6fb892ffa000f69a9a2c30ecba4f8592eb8c47fca7e3b2dbcfa1e79e6d44d58a',
        },
    ],
    checksumsUrl: `${releaseUrl}/SHA256SUMS`,
    notesUrl: `${repositoryUrl}/releases/tag/v13.0-alpha7`,
    allReleasesUrl: `${repositoryUrl}/releases`,
}

export const downloadHref = '/#download'
