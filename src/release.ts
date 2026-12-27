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
const fileVersion = '13.0-rc3'

const releaseUrl = `${repositoryUrl}/releases/download/v${fileVersion}`

export const release: Release = {
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 RC 3',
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
            sha256: 'bf6e5af07d65f8b17f0154e10c446484949584cd23d17cc606bfa0535f445c90',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            url: `${releaseUrl}/scirocco-${fileVersion}-arm64.iso`,
            size: '1.5 GB',
            sha256: 'c637873805d21e0128f23286d5fee4799953e3113a56d36a0144a640418c17e5',
        },
    ],
    checksumsUrl: `${releaseUrl}/SHA256SUMS`,
    notesUrl: `${repositoryUrl}/releases/tag/v${fileVersion}`,
    allReleasesUrl: `${repositoryUrl}/releases`,
}
