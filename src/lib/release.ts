import { releasesUrl } from '#lib/links'

type Stage = 'alpha' | 'rc' | 'final'

interface StageDetails {
    version: string
    // As in the names of the tag and of the files.
    fileVersion: string
    notice?: {
        name: string
        advice: string
    }
}

const baseVersion = '13.0'
const currentStage: Stage = 'rc'
// Ignored by the final release.
const iteration = 3

const stages: Record<Stage, StageDetails> = {
    alpha: {
        version: `${baseVersion} Alpha ${iteration}`,
        fileVersion: `${baseVersion}-alpha${iteration}`,
        notice: {
            name: 'an alpha release',
            advice: 'for testing, not yet for everyday use',
        },
    },
    rc: {
        version: `${baseVersion} RC ${iteration}`,
        fileVersion: `${baseVersion}-rc${iteration}`,
        notice: {
            name: 'a release candidate',
            advice: 'in its last tests before the final release',
        },
    },
    final: {
        version: baseVersion,
        fileVersion: baseVersion,
    },
}

const { version, fileVersion, notice } = stages[currentStage]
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
            sha256: 'bf6e5af07d65f8b17f0154e10c446484949584cd23d17cc606bfa0535f445c90',
        },
        {
            architecture: 'arm64',
            label: 'ARM64',
            platform: 'ARM64 with UEFI',
            url: `${downloadUrl}/scirocco-${fileVersion}-arm64.iso`,
            size: '1.5 GB',
            sha256: 'c637873805d21e0128f23286d5fee4799953e3113a56d36a0144a640418c17e5',
        },
    ],
    checksumsUrl: `${downloadUrl}/SHA256SUMS`,
    notesUrl: `${releasesUrl}/tag/v${fileVersion}`,
}
