export type StationDirectoryGroup = { zone: string; stations: string[] }

export const STATION_DIRECTORY_KEY = 'new-vision-policing.station-directory.v1'
export const STATION_DIRECTORY_EVENT = 'new-vision-policing:station-directory-updated'

// These four names already appear in the new prototype. Their zone mapping is
// intentionally marked unverified; the old portal's actual rows live in Supabase.
export const demoStationDirectory: StationDirectoryGroup[] = [{
  zone: 'Demo directory — unverified',
  stations: ['Naupada Police Station', 'Kalwa Police Station', 'Vartak Nagar Police Station', 'Thane Nagar Police Station'],
}]

export function loadStationDirectory(): StationDirectoryGroup[] {
  if (typeof window === 'undefined') return demoStationDirectory
  try {
    const raw = window.localStorage.getItem(STATION_DIRECTORY_KEY)
    if (!raw) return demoStationDirectory
    const parsed = JSON.parse(raw) as StationDirectoryGroup[]
    if (!Array.isArray(parsed)) return demoStationDirectory
    const valid = parsed.filter(g => typeof g?.zone === 'string' && Array.isArray(g.stations))
      .map(g => ({ zone: g.zone.trim(), stations: g.stations.filter(s => typeof s === 'string').map(s => s.trim()).filter(Boolean) }))
      .filter(g => g.zone && g.stations.length)
    return valid.length ? valid : demoStationDirectory
  } catch { return demoStationDirectory }
}

export function saveStationDirectory(groups: StationDirectoryGroup[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STATION_DIRECTORY_KEY, JSON.stringify(groups))
  window.dispatchEvent(new Event(STATION_DIRECTORY_EVENT))
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = []
  let value = '', quoted = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"' && quoted && line[i + 1] === '"') { value += '"'; i++ }
    else if (ch === '"') quoted = !quoted
    else if (ch === ',' && !quoted) { cells.push(value.trim()); value = '' }
    else value += ch
  }
  cells.push(value.trim())
  return cells
}

export function parseStationDirectoryCsv(text: string): StationDirectoryGroup[] {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(line => line.trim())
  if (lines.length < 2) throw new Error('CSV must contain a header and at least one station row.')
  const headers = parseCsvLine(lines[0]).map(h => h.toLowerCase().replace(/[^a-z]/g, ''))
  const zoneIndex = headers.findIndex(h => ['zone', 'zonename', 'division', 'unit'].includes(h))
  const stationIndex = headers.findIndex(h => ['name', 'station', 'policestation', 'stationname'].includes(h))
  if (zoneIndex < 0 || stationIndex < 0) throw new Error('CSV headers must include zone and name (or station).')
  const grouped = new Map<string, Set<string>>()
  for (const line of lines.slice(1)) {
    const cells = parseCsvLine(line)
    const zone = cells[zoneIndex]?.trim()
    const station = cells[stationIndex]?.trim()
    if (!zone || !station) continue
    if (!grouped.has(zone)) grouped.set(zone, new Set())
    grouped.get(zone)!.add(station)
  }
  const result = [...grouped.entries()].map(([zone, stations]) => ({ zone, stations: [...stations] }))
  if (!result.length) throw new Error('No valid zone/station rows were found.')
  return result
}
