import { releasesUrl } from '#lib/links'

type Stage = 'alpha' | 'rc' | 'final'

interface StageDetails {
    version: string
    // As in the names of the tag and of the files.
    fileVersion: string
    // As in the names of the Debian packages.
    packageVersion: string
    notice?: {
        name: string
        advice: string
    }
}

const baseVersion = '13.0'
const currentStage: Stage = 'final'
// Ignored by the final release.
const iteration = 3

const stages: Record<Stage, StageDetails> = {
    alpha: {
        version: `${baseVersion} Alpha ${iteration}`,
        fileVersion: `${baseVersion}-alpha${iteration}`,
        packageVersion: `${baseVersion}~alpha${iteration}`,
        notice: {
            name: 'an alpha release',
            advice: 'for testing, not yet for everyday use',
        },
    },
    rc: {
        version: `${baseVersion} RC ${iteration}`,
        fileVersion: `${baseVersion}-rc${iteration}`,
        packageVersion: `${baseVersion}~rc${iteration}`,
        notice: {
            name: 'a release candidate',
            advice: 'in its last tests before the final release',
        },
    },
    final: {
        version: baseVersion,
        fileVersion: baseVersion,
        packageVersion: baseVersion,
    },
}

const { version, fileVersion, packageVersion, notice } = stages[currentStage]
const downloadUrl = `${releasesUrl}/download/v${fileVersion}`

export const release = {
    series: '13',
    codename: 'Torre Pali',
    version,
    stage: notice,
    // The first image is the default choice.
    images: [
        {
            architecture: 'amd64',
            label: 'x86-64',
            platform: '64-bit PC',
            url: `${downloadUrl}/scirocco-${fileVersion}-amd64.iso`,
            size: '1.6 GB',
            sha256: '0dfaf45ef7a69e39d2b3671aae0f40e735896423658f72bb000196a1b3c383c1',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            url: `${downloadUrl}/scirocco-${fileVersion}-arm64.iso`,
            size: '1.5 GB',
            sha256: '1e06112845f02f37419331e318abe46f9be7bd810bc47dea33e66c355b1caee0',
        },
    ],
    checksumsUrl: `${downloadUrl}/SHA256SUMS`,
    notesUrl: `${releasesUrl}/tag/v${fileVersion}`,
}

// Markdown pages write PACKAGE_VERSION where a command names a package file.
export function fillPackageVersion(text: string) {
    return text.replaceAll('PACKAGE_VERSION', packageVersion)
}
