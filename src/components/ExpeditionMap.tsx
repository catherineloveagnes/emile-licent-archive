import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Icon } from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface ExpeditionLocation {
  id: number
  name: string
  coordinates: [number, number]
  year: string
  description: string
  discoveries: string[]
  visits: number
}

const expeditionLocations: ExpeditionLocation[] = [
  {
    id: 1,
    name: "天津",
    coordinates: [39.1231, 117.1930],
    year: "1914-1939",
    description: "桑志华在中国的大本营",
    discoveries: ["建立北疆博物院", "收藏超过20万件标本", "华北地区的科考中心"],
    visits: 25
  },
  {
    id: 2,
    name: "萨拉乌苏",
    coordinates: [37.9917, 108.7163],
    year: "1923-1924",
    description: "内蒙古高原的重要化石产地",
    discoveries: ["首次发现完整披毛犀骨骼", "旧石器时代遗址", "更新世哺乳动物化石"],
    visits: 3
  },
  {
    id: 3,
    name: "庆阳",
    coordinates: [35.7348, 107.6398],
    year: "1921-1930",
    description: "甘肃东部的地质考察点",
    discoveries: ["更新世地层研究", "黄土高原地质构造", "古生物化石采集"],
    visits: 5
  },
  {
    id: 4,
    name: "大同",
    coordinates: [40.0903, 113.2970],
    year: "1918-1928",
    description: "山西北部的煤田地质考察",
    discoveries: ["二叠纪煤矿层", "古生代植物化石", "地质构造调查"],
    visits: 4
  },
  {
    id: 5,
    name: "阳原泥河湾",
    coordinates: [40.1085, 114.1974],
    year: "1930-1935",
    description: "河北西北部的重要古人类遗址",
    discoveries: ["泥河湾动物群", "旧石器时代遗址", "早期人类活动证据"],
    visits: 6
  },
  {
    id: 6,
    name: "水洞沟",
    coordinates: [38.4057, 106.0094],
    year: "1923-1927",
    description: "宁夏银川附近的旧石器时代遗址",
    discoveries: ["旧石器时代石器", "古人类活动遗迹", "多层文化遗址"],
    visits: 4
  },
  {
    id: 7,
    name: "鄂尔多斯",
    coordinates: [39.8165, 109.9579],
    year: "1924-1930",
    description: "内蒙古中南部的沙漠高原",
    discoveries: ["恐龙化石", "中生代地层", "古脊椎动物化石"],
    visits: 3
  },
  {
    id: 8,
    name: "河套地区",
    coordinates: [40.7486, 107.3875],
    year: "1919-1936",
    description: "黄河河套地区的地质考察",
    discoveries: ["黄河地质变迁史", "新生代地层", "古河道研究"],
    visits: 7
  }
]

const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

const vintageMapUrl = 'https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png'
const attribution = '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/about" target="_blank">OpenStreetMap</a> contributors'

export default function ExpeditionMap() {
  return (
    <section id="expedition-map" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-playfair text-4xl md:text-5xl font-bold text-dark-slate mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          科考路线地图
        </motion.h2>

        <motion.div
          className="bg-white rounded-xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <MapContainer
            center={[39.9042, 116.4074]}
            zoom={5}
            className="h-[600px] w-full"
          >
            <TileLayer
              url={vintageMapUrl}
              attribution={attribution}
            />
            {expeditionLocations.map((location) => (
              <Marker
                key={location.id}
                position={location.coordinates}
                icon={customIcon}
              >
                <Popup className="custom-popup">
                  <div className="p-4 max-w-sm">
                    <h3 className="font-playfair text-xl font-bold text-dark-slate mb-2">
                      {location.name}
                    </h3>
                    <div className="mb-3">
                      <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded text-sm font-medium">
                        {location.year}
                      </span>
                      <span className="ml-2 text-sm text-gray-600">
                        考察 {location.visits} 次
                      </span>
                    </div>
                    <p className="font-sans text-gray-700 mb-4">
                      {location.description}
                    </p>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">重要发现：</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        {location.discoveries.map((discovery, index) => (
                          <li key={index}>{discovery}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                <span className="font-sans text-sm text-gray-700">考察点</span>
              </div>
              <div className="font-sans text-sm text-gray-600">
                共 {expeditionLocations.length} 个重要科考地点
              </div>
              <div className="font-sans text-sm text-gray-600">
                1914-1939 年间的科学考察路线
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="font-playfair text-2xl font-semibold text-dark-slate mb-6">
              科考范围
            </h3>
            <p className="font-sans text-gray-700 leading-relaxed mb-4">
              桑志华的科考足迹遍布华北、西北地区，从天津的博物馆总部出发，深入内蒙古高原、黄河流域、黄土高原等地。
            </p>
            <p className="font-sans text-gray-700 leading-relaxed">
              他的考察路线覆盖了现代地质学、古生物学和考古学的重要地点，为中国北方地区的科学研究奠定了基础。
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="font-playfair text-2xl font-semibold text-dark-slate mb-6">
              科考成果
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-amber-500 mr-3">•</span>
                <span className="font-sans text-gray-700">发现大量更新世哺乳动物化石</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-500 mr-3">•</span>
                <span className="font-sans text-gray-700">确认多个旧石器时代遗址</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-500 mr-3">•</span>
                <span className="font-sans text-gray-700">建立北疆博物院，收藏20多万件标本</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-500 mr-3">•</span>
                <span className="font-sans text-gray-700">发表多部科学著作，记录考察成果</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
