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
const fileVersion = '13.0-alpha8'

const releaseUrl = `${repositoryUrl}/releases/download/v${fileVersion}`

export const release: Release = {
    series: '13',
    codename: 'Torre Pali',
    version: '13.0 Alpha 8',
    stage: {
        name: 'an alpha release',
        advice: 'for testing, not yet for everyday use',
    },
    images: [
        {
            architecture: 'amd64',
            label: 'x86-64',
            platform: '64-bit PC',
            url: `${releaseUrl}/scirocco-${fileVersion}-amd64.iso`,
            size: '1.8 GB',
            sha256: '7132f727cda825238a1f92918e8ad0565e20aa44a6aac86d838329e61990bb03',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            url: `${releaseUrl}/scirocco-${fileVersion}-arm64.iso`,
            size: '1.7 GB',
            sha256: 'bcbb069736dc3ec2fa5bd4aa7834177d058b260db453c4fbb9303ecb5f85b5df',
        },
    ],
    checksumsUrl: `${releaseUrl}/SHA256SUMS`,
    notesUrl: `${repositoryUrl}/releases/tag/v${fileVersion}`,
    allReleasesUrl: `${repositoryUrl}/releases`,
}
