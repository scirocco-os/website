import { releasesUrl } from '#lib/links'

// As in the tag and in the names of the files: 13.1, 13.1-rc2 or 13.1-alpha1.
const fileVersion = '13.0.1'

interface Stage {
    label: string
    name: string
    advice: string
}

const stages: Record<string, Stage> = {
    alpha: {
        label: 'Alpha',
        name: 'an alpha release',
        advice: 'for testing, not yet for everyday use',
    },
    rc: {
        label: 'RC',
        name: 'a release candidate',
        advice: 'in its last tests before the final release',
    },
}

const [finalVersion, stageName = '', iteration] = fileVersion.split(/-([a-z]+)/)
const stage = stages[stageName]

// Debian sorts 13.1~rc2 before 13.1.
const packageVersion = fileVersion.replace('-', '~')
const downloadUrl = `${releasesUrl}/download/v${fileVersion}`

export const release = {
    series: '13',
    codename: 'Torre Pali',
    version: stage ? `${finalVersion} ${stage.label} ${iteration}` : fileVersion,
    stage,
    // The first image is the default choice.
    images: [
        {
            architecture: 'amd64',
            label: 'x86-64',
            platform: '64-bit PC',
            url: `${downloadUrl}/scirocco-${fileVersion}-amd64.iso`,
            size: '1.6 GB',
            sha256: 'eb21033e5b88812dab4e28c642e6c6075955c22f125cd89a910aa2f2d6cd1e08',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            url: `${downloadUrl}/scirocco-${fileVersion}-arm64.iso`,
            size: '1.5 GB',
            sha256: 'd468a8459e47d93a89c39aeeec365ccbd007c0b1be81fae18ce97bbb71d5e694',
        },
    ],
    checksumsUrl: `${downloadUrl}/SHA256SUMS`,
    notesUrl: `${releasesUrl}/tag/v${fileVersion}`,
}

// Markdown pages write PACKAGE_VERSION where a command names a package file.
export function fillPackageVersion(text: string) {
    return text.replaceAll('PACKAGE_VERSION', packageVersion)
}
