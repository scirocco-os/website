import { repositoryUrl } from '#links'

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
    // Left out from the final release on.
    stage?: {
        name: string
        advice: string
    }
    // The first image is the default choice.
    images: ReleaseImage[]
    checksumsUrl: string
    notesUrl: string
    allReleasesUrl: string
}

// As in the names of the tag and of the files.
const fileVersion = '13.0-rc1'

const releaseUrl = `${repositoryUrl}/releases/download/v${fileVersion}`

export const release: Release = {
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 RC 1',
    stage: {
        name: 'a release candidate',
        advice: 'in its last tests before the final release',
    },
    images: [
        {
            architecture: 'amd64',
            label: 'x86-64',
            platform: '64-bit PC',
            url: `${releaseUrl}/scirocco-${fileVersion}-amd64.iso`,
            size: '1.6 GB',
            sha256: '8fba0bf9f890b68658351766533aedef7c84cadff7d2170ed8f877c53f00a2fc',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            url: `${releaseUrl}/scirocco-${fileVersion}-arm64.iso`,
            size: '1.5 GB',
            sha256: '8cd91c67dc59f4d9778c849a1e798c60154855e82944ff9bd5cd3d1ef1ef839b',
        },
    ],
    checksumsUrl: `${releaseUrl}/SHA256SUMS`,
    notesUrl: `${repositoryUrl}/releases/tag/v${fileVersion}`,
    allReleasesUrl: `${repositoryUrl}/releases`,
}
