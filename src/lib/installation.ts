// Fictional project data for the interactive product tour. No live job records.
export const appliances = [
  ['Refrigerator', '007-fridge'],
  ['Range', '009-stove'],
  ['Dishwasher', '005-dishwasher'],
  ['Washer', '006-washing-machine'],
  ['Dryer', '004-tumble-dryer']
]

export const floors = [14, 13, 12, 11, 10]
export const statuses = ['Installed', 'In progress', 'Blocked'] as const
export type Status = typeof statuses[number]

const jobs: Record<number, string[]> = {
  14: ['IIIII', 'IIIIW', 'IIWWW', 'IIBWW', 'IWWWW', 'WWWWW'],
  13: ['IIIII', 'IIIII', 'IIBWW', 'IIWWW', 'IBWWW', 'WWWWW'],
  12: ['IIIII', 'IIBII', 'IIIII', 'IIIWW', 'IIIWW', 'IWWBW'],
  11: ['IIIII', 'IIIII', 'IIBII', 'IIIII', 'IIIIW', 'IIIWW'],
  10: ['IIIII', 'IIIII', 'IIIII', 'IIIII', 'IIIII', 'IIIII']
}

const notes = [
  'Cabinet opening too narrow.',
  'Outlet missing behind the range.',
  'Water supply line missing.',
  'Drain connection missing.',
  'Vent connection missing.'
]

export function unitsOn(floor: number) {
  return jobs[floor].map((row, index) => {
    const items = appliances.map(([name, icon], i) => ({
      name,
      icon: '/appliances/' + icon + '.png',
      status: row[i] === 'I' ? statuses[0] : row[i] === 'W' ? statuses[1] : statuses[2]
    }))
    return {
      number: floor * 100 + index + 1,
      items,
      installed: row.split('I').length - 1,
      note: notes[row.indexOf('B')],
      status: row.includes('B') ? statuses[2] : row.includes('W') ? statuses[1] : statuses[0]
    }
  })
}
