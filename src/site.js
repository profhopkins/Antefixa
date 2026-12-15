export const sections = [
  ['object-library','Object Library','Open a record for one sculpture. Its findspot, date and publication history will sit alongside photographs, a 3D model and observations about the clay and surviving color.'],
  ['exploration','Exploration','Follow a form from one sanctuary to another on a map. Use the timeline to narrow the dates, or compare shapes in three dimensions to see where two faces differ.'],
  ['explanation','Explanation','Read essays about the people who made sacred buildings. Links back to objects and comparisons will let you examine the evidence for each argument.'],
  ['expansion','Expansion','Learn how the team records surfaces, builds models and analyzes clay. Shared procedures will help other researchers make comparable observations and extend the study.']
]
export const studies = [
  ['geography','Geography'], ['time','Time'], ['object-morphology','Object Morphology']
]
export const pictures = {
  falerii: 'Eight satyr fragments from Falerii above their corresponding 3D models',
  clay: 'Rock and mineral grains in the fired clay under magnification',
  surface: 'Traces of red ochre, white slip and blue pigment under magnification',
  moulds: 'Two terracotta moulds from Falerii depicting a satyr and Juno Sospita'
}
export const url = (path='') => import.meta.env.BASE_URL.replace(/\/$/,'') + '/' + path + (path ? '/' : '')
