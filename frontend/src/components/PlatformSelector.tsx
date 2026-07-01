import type { Platform } from '../types/upload'

const platforms: Platform[] = ['Instagram', 'TikTok', 'YouTube', 'Facebook']

type PlatformSelectorProps = {
  selectedPlatforms: Platform[]
  onChange: (platforms: Platform[]) => void
}

export function PlatformSelector({
  selectedPlatforms,
  onChange,
}: PlatformSelectorProps) {
  const togglePlatform = (platform: Platform) => {
    if (selectedPlatforms.includes(platform)) {
      onChange(selectedPlatforms.filter((item) => item !== platform))
      return
    }

    onChange([...selectedPlatforms, platform])
  }

  return (
    <div className="platform-selector" aria-label="Select platforms">
      {platforms.map((platform) => (
        <button
          type="button"
          key={platform}
          className={selectedPlatforms.includes(platform) ? 'selected' : ''}
          onClick={() => togglePlatform(platform)}
        >
          {platform}
        </button>
      ))}
    </div>
  )
}
