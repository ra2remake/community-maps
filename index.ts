import type { Pack } from '@ra2remake/engine/packages/content/index.js'
export const community: Pack = {
  id: 'ww:community-maps',
  version: '1.0.0',
  requires: {
    'ww:ra2': '2.0.0',
  },
}

export const mapSource = { owner: community.id, folder: 'community-maps', optional: true } as const
