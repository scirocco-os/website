export type Architecture = 'amd64' | 'arm64'

interface ImageDetails {
    architecture: Architecture
    label: string
    platform: string
}

interface AvailableImage extends ImageDetails {
    available: true
    url: string
    size: string
    sha256?: string
    signatureUrl?: string
}

interface UpcomingImage extends ImageDetails {
    available: false
}

export type ReleaseImage = AvailableImage | UpcomingImage

interface Release {
    series: string
    // Website only, never in the OS.
    codename: string
    version: string
    stage?: 'Alpha' | 'Beta'
    // The first image is the default choice.
    images: ReleaseImage[]
    checksumsUrl?: string
    notesUrl: string
    allReleasesUrl: string
}

export const repositoryUrl = 'https://github.com/scirocco-os/scirocco'

const releaseUrl = `${repositoryUrl}/releases/download/v13.0-alpha6`

export const release: Release = {
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 Alpha 6',
    stage: 'Alpha',
    images: [
        {
            architecture: 'amd64',
            label: 'x86-64',
            platform: '64-bit PC',
            available: true,
            url: `${releaseUrl}/scirocco-13.0-alpha6-amd64.iso`,
            size: '1.8 GB',
            sha256: '6960c292fb170cc44079dbdfe858dd9817ab3d718f3c0b87ab0ec9f322931c24',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            available: true,
            url: `${releaseUrl}/scirocco-13.0-alpha6-arm64.iso`,
            size: '1.6 GB',
            sha256: '17ea0548519bf1e462f1f71f8fa53ad6e2a50af62e5cd0a56d5be5d92eda9516',
        },
    ],
    checksumsUrl: `${releaseUrl}/SHA256SUMS`,
    notesUrl: `${repositoryUrl}/releases/tag/v13.0-alpha6`,
    allReleasesUrl: `${repositoryUrl}/releases`,
}

export const hasDownload = release.images.some((image) => {
    return image.available
})

export const downloadHref = '/#download'
