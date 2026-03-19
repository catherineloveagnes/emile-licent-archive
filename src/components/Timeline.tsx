import { motion } from 'framer-motion'

interface TimelineItem {
  year: string
  location: string
  discovery: string
  description: string
  details: string
}

const timelineData: TimelineItem[] = [
  {
    year: "1914",
    location: "天津",
    discovery: "抵达中国",
    description: "开始华北科学考察",
    details: "桑志华受法国耶稣会派遣，来到中国天津，开始考察华北地区的地质、动植物。"
  },
  {
    year: "1918",
    location: "陕西、山西",
    discovery: "首次大规模考察",
    description: "黄河流域地质调查",
    details: "深入黄河流域，在陕西、山西进行大规模考察，收集了大量地质和化石标本。"
  },
  {
    year: "1922",
    location: "天津",
    discovery: "筹建北疆博物院",
    description: "创立中国北方首座自然博物馆",
    details: "在天津创办北疆博物院（Hoangho-Paiho Museum），开始系统性收藏华北地区标本。"
  },
  {
    year: "1923",
    location: "宁夏水洞沟、内蒙萨拉乌苏",
    discovery: "旧石器时代遗址",
    description: "发现远古人类活动遗迹",
    details: "在水洞沟和萨拉乌苏发现旧石器时代遗址，出土大量石器，证实华北地区早期人类活动。"
  },
  {
    year: "1924",
    location: "内蒙古乌审旗萨拉乌苏",
    discovery: "披毛犀化石",
    description: "首次发现完整披毛犀骨骼",
    details: "在萨拉乌苏河流域发现完整披毛犀化石，这是首次在华北地区发现更新世哺乳动物化石。"
  },
  {
    year: "1928",
    location: "内蒙古高原",
    discovery: "蒙古高原新物种",
    description: "深处戈壁滩科学考察",
    details: "穿越戈壁滩，在内蒙古高原进行为期一年的考察，发现众多新物种和地质构造。"
  },
  {
    year: "1930",
    location: "河北阳原泥河湾",
    discovery: "泥河湾动物群",
    description: "发现更新世早期化石群",
    details: "在泥河湾盆地发现丰富的更新世早期哺乳动物化石群，为研究华北古环境提供重要证据。"
  },
  {
    year: "1937",
    location: "华北各地",
    discovery: "考察受战争影响",
    description: "抗日战争爆发影响研究",
    details: "日军侵华战争爆发，桑志华的科学考察受到严重影响，但北疆博物院仍坚持开放。"
  },
  {
    year: "1939",
    location: "返回法国",
    discovery: "结束中国考察",
    description: "25年考察事业终结",
    details: "结束在中国25年的科学考察生涯，返回法国，北疆博物院由中国科学家继续管理。"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 50
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
}

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 px-6 bg-museum-parchment/50 relative">
      {/* Decorative top element */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-museum-amber to-transparent opacity-30"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          className="relative mb-16 vintage-heading"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-museum-dark mb-6 text-center vintage-text-shadow">
            科学考察时间线
          </h2>
          <p className="font-crimson text-xl text-museum-brown text-center italic max-w-2xl mx-auto">
            追溯桑志华在华北地区的二十五年科考历程
          </p>
        </motion.div>

        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Vintage vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-museum-amber via-museum-gold to-museum-amber shadow-lg"></div>

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={item.year + item.location}
                className="timeline-item relative flex items-center"
                variants={itemVariants}
              >
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-dark-slate rounded-full border-4 border-white shadow-lg z-10"></div>

                <motion.div
                  className={`ml-20 md:ml-0 w-full md:w-[calc(50%-2rem)] ${
                    index % 2 === 1 ? 'md:ml-auto' : 'md:mr-auto md:translate-x-0'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200">
                    {/* Year and Location */}
                    <div className="flex flex-wrap items-baseline gap-4 mb-4">
                      <span className="bg-dark-slate text-white text-2xl md:text-3xl font-bold px-4 py-2 rounded">
                        {item.year}
                      </span>
                      <span className="font-sans text-lg font-semibold text-gray-700">
                        {item.location}
                      </span>
                    </div>

                    {/* Discovery highlight */}
                    <div className="mb-4">
                      <span className="inline-block bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                        {item.discovery}
                      </span>
                    </div>

                    {/* Description */}
                    <h3 className="font-playfair text-xl md:text-2xl font-semibold text-dark-slate mb-4">
                      {item.description}
                    </h3>

                    {/* Details */}
                    <p className="font-sans text-gray-600 text-base leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
