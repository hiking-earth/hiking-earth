/** 公开目录来源清单。id 必须与 data/catalog-sources 的 source id 一致。 */
export const CATALOG_SOURCES = [
  { id: 'osm', label: 'OSM' },
  { id: 'usfs', label: '美国国家森林' },
  { id: 'hk', label: '香港官方步道' },
  { id: 'nzdoc', label: '新西兰环保部官方步道' },
  { id: 'parkscanada', label: '加拿大公园管理局' },
  { id: 'nsw-npws', label: '新南威尔士州公园步道' },
  { id: 'england', label: '英格兰国家步道' },
  { id: 'wales', label: '威尔士国家步道' },
  { id: 'japan-tokai', label: '日本·东海自然步道' },
  { id: 'scotland-argyll', label: '苏格兰阿盖尔-比特核心步道' },
  { id: 'ni-midulster', label: '北爱尔兰·米德阿尔斯特公共通行权' },
  { id: 'norfolk-prow', label: '英格兰诺福克公共通行权' },
  { id: 'cambridgeshire-prow', label: '英格兰剑桥郡公共通行权' },
  { id: 'nps-public-trails', label: '美国国家公园步道（NPS）' },
  { id: 'usgs-trails', label: '美国全国数字步道（USGS）' },
  { id: 'swisstopo-wanderwege', label: '瑞士 swisstopo 官方徒步网络（待核验）' },
  { id: 'victoria-recreation-tracks', label: '澳大利亚·维多利亚州官方步道' },
  { id: 'queensland-qpws-trails', label: '澳大利亚·昆士兰州官方步道' },
  { id: 'taiwan-trails', label: '台湾观光署官方步道（待核验）' },
  { id: 'korea-durunubi-trails', label: '韩国·韩国旅游发展局 DuruNubi 官方步道（待核验）' },
] as const;

export type CatalogSourceEntry = (typeof CATALOG_SOURCES)[number];
export const CATALOG_SOURCE_LABELS = CATALOG_SOURCES.map(source => source.label);
