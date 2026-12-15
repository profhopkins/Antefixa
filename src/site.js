export const sections = [
  ['object-library','Object Library','The catalogue brings together the provenance, archaeological context and publication history of each sculpture with the project’s documentation of its fabric, polychromy and morphology.'],
  ['exploration','Exploration','Maps, chronologies and three-dimensional comparisons will permit separate inquiries into the distributions of sculptural types, materials and techniques.'],
  ['explanation','Explanation','Essays on sacred craft in central Italy will link individual arguments to the objects, comparative series and analyses on which they depend.'],
  ['expansion','Expansion','The publication of protocols for sampling, imaging and comparative analysis will allow colleagues working with other collections to assess and extend the corpus.']
]
export const studies = [
  ['geography','Geography'], ['time','Time'], ['object-morphology','Object Morphology']
]
export const pictures = {
  fragments: 'Three terracotta fragments against black, with painted eyes, a patterned surface and a head with deeply modelled curls',
  necklaces: 'Overlaid models of female heads showing differences in the alignment of necklaces and bases',
  'central-italy': 'Relief map of central Italy showing project sites from Arezzo and Perugia to Rome and Circeo',
  cerveteri: 'Painted antefix from Cerveteri with a female head framed by red and cream volutes',
  falerii: 'Eight satyr fragments from Falerii above their corresponding 3D models',
  clay: 'Rock and mineral grains in the fired clay under magnification',
  surface: 'Traces of red ochre, white slip and blue pigment under magnification',
  moulds: 'Two terracotta moulds from Falerii depicting a satyr and Juno Sospita'
}
export const url = (path='') => import.meta.env.BASE_URL.replace(/\/$/,'') + '/' + path + (path ? '/' : '')
