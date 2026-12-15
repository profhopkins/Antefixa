export const sections = [
  ['object-library','Object Library','Start with a single antefix. A record will bring together photographs, dimensions, material, date, findspot and museum inventory number.'],
  ['exploration','Exploration','Compare objects by geography, time or morphology. Look for a recurring shape across different places, or compare the faces made in one region over time.'],
  ['explanation','Explanation','Read essays about how roof ornaments were made and used. Links to individual objects will let you look closely at the evidence behind an interpretation.'],
  ['expansion','Expansion','Follow the steps behind the research, from photography and 3D recording to the analysis of clay. These guides will help other collections contribute comparable records.']
]
export const studies = [
  ['geography','Geography'], ['time','Time'], ['object-morphology','Object Morphology']
]
export const pictures = {
  253581: 'Painted Gorgon, Tarentum, ca. 540 BCE',
  250968: 'Gorgon, Tarentum, second half of the 5th century BCE',
  248338: 'Head of Medusa, South Italy, 4th century BCE',
  248379: 'Head of Medusa, South Italy, 4th century BCE',
  251423: 'Head of a satyr, Etruscan, 5th century BCE',
  252929: 'Head of Medusa, Etruscan, 6th century BCE',
  248487: 'Roman terracotta antefix, late 1st century BCE to early 1st century CE'
}
export const url = (path='') => import.meta.env.BASE_URL.replace(/\/$/,'') + '/' + path + (path ? '/' : '')
