import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface GalleryItem {
  id: number
  title: string
  description: string
  location: string
  date: string
  type: 'photo' | 'sketch'
  details: string
  imageUrl?: string
}

const galleryData: GalleryItem[] = [
  {
    id: 1,
    title: "桑志华工作照",
    description: "在实验室中整理化石标本",
    location: "天津北疆博物院",
    date: "1925年",
    type: "photo",
    imageUrl: "/images/expedition/fr-licent-lab.png",
    details: "这张照片拍摄于北疆博物院实验室，展示了桑志华正在整理从内蒙古高原采集回来的化石标本。桌上摆放着披毛犀、野牛等更新世动物的化石。照片中可以看到他认真记录每一个标本的来源地和地质层位，体现了他严谨的科学态度。北疆博物院为这些珍贵标本提供了现代化的保存和研究条件。"
  },
  {
    id: 2,
    title: "萨拉乌苏河考察",
    description: "在河边寻找化石露头",
    location: "内蒙古乌审旗",
    date: "1924年",
    type: "photo",
    imageUrl: "/images/expedition/salawusu-excavation-1924.jpg",
    details: "这张照片记录了1924年在萨拉乌苏河流域发现披毛犀化石时的场景。萨拉乌苏河位于内蒙古高原，河谷两岸出露更新世地层，是重要的化石产地。桑志华在这里发现了完整的披毛犀骨骼化石，这是首次在华北地区发现更新世哺乳动物的完整骨架，具有重大的科学意义。"
  },
  {
    id: 3,
    title: "披毛犀化石素描",
    description: "对发现的披毛犀骨骼进行科学绘制",
    location: "北疆博物院",
    date: "1924年",
    type: "sketch",
    imageUrl: "/images/sketches/woolly-rhino-drawing-1924.jpg",
    details: "这是桑志华亲手绘制的披毛犀骨骼图。作为一名严谨的科学家，他不仅要收集标本，还要进行详细的科学记录和绘图。这幅素描图准确地记录了披毛犀骨骼的形态特征、测量数据和保存状态。这种细致的科学绘图是20世纪初期古生物学研究的重要方法，为后续研究提供了宝贵的一手资料。"
  },
  {
    id: 4,
    title: "泥河湾盆地考察",
    description: "在泥河湾寻找更新世化石",
    location: "河北阳原",
    date: "1930年",
    type: "photo",
    imageUrl: "/images/expedition/nihewan-basin-1930.jpg",
    details: "泥河湾盆地是中国北方最重要的更新世早期地点之一。这张照片拍摄于1930年的考察中，桑志华正在泥河湾的湖相层中寻找化石。泥河湾的地层中保存了丰富的更新世早期哺乳动物化石，包括许多已经灭绝的物种。这些发现为研究华北地区的古环境变迁和生物演化提供了重要证据。"
  },
  {
    id: 5,
    title: "石器标本手绘",
    description: "旧石器时代石器工具科学绘图",
    location: "水洞沟遗址",
    date: "1923年",
    type: "sketch",
    imageUrl: "/images/sketches/stone-tools-shuidonggou-1923.jpg",
    details: "这幅手绘图记录了在水洞沟遗址发现的旧石器时代石器工具。水洞沟是中国北方重要的旧石器时代遗址，出土了大量石器。桑志华对每一件石器都进行了详细的测量和绘图，记录了其制作工艺、使用痕迹和形态特征。这些细致的科学记录为研究早期人类的技术能力和行为模式提供了重要资料。"
  },
  {
    id: 6,
    title: "北疆博物院建筑",
    description: "博物院主楼外貌",
    location: "天津",
    date: "1925年",
    type: "photo",
    details: "北疆博物院（Hoangho-Paiho Museum）于1925年正式对外开放，这座欧式建筑成为中国北方第一座自然历史博物馆。照片显示了博物院的主楼，这座建筑本身就是天津的重要文化地标。博物院内设有多个展厅，收藏了桑志华25年来采集的20多万件标本，包括地质、古生物、植物、动物等各个领域的收藏。"
  },
  {
    id: 7,
    title: "地质剖面素描",
    description: "萨拉乌苏河地质剖面",
    location: "内蒙古",
    date: "1924年",
    type: "sketch",
    details: "这幅素描图详细记录了萨拉乌苏河流域的地质剖面。桑志华不仅关注化石本身，还非常重视化石的地质背景。这幅图准确地绘制了不同地质层位的岩性、厚度和化石分布情况。这种综合性的地质记录方法体现了现代古生物学和地质学的研究理念，为理解化石的时代和环境背景提供了关键信息。"
  },
  {
    id: 8,
    title: "野外考察队",
    description: "与当地向导在考察途中",
    location: "陕北高原",
    date: "1918年",
    type: "photo",
    details: "这张照片展示了桑志华与当地向导在陕北高原考察的情景。早期在中国的科学考察离不开当地人的帮助。这些向导不仅熟悉地形，还能提供有关化石露头的宝贵信息。桑志华非常重视与当地社区的合作关系，这种合作精神促进了科学知识的传播和共享。照片中可以看到当时的考察条件非常艰苦，但这丝毫没有减少他对科学探索的热情。"
  },
  {
    id: 9,
    title: "化石标本整理",
    description: "在野外营地整理当天采集的标本",
    location: "甘肃庆阳",
    date: "1921年",
    type: "photo",
    details: "这张照片记录了在甘肃庆阳考察时，桑志华在野外营地整理当天采集的化石标本。即使在艰苦的野外条件下，他仍然坚持对每一个标本进行详细的记录和包装。这种严谨的科学态度确保了标本的完整性和科学价值。照片中的木箱和包装材料都是从天津运来的，体现了他对标本保护的重视。"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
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

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.2
    }
  }
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2
    }
  }
}

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  return (
    <section id="gallery" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-playfair text-4xl md:text-5xl font-bold text-dark-slate mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          历史影像与科学绘图
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {galleryData.map((item) => (
            <motion.div
              key={item.id}
              className="cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                {/* Historical image */}
                <div className="relative h-64 overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover vintage-photo hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="bg-gradient-to-br from-museum-cream to-museum-parchment h-full flex items-center justify-center text-museum-brown">
                      <svg className="w-16 h-16 text-museum-amber/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  {/* Type indicator */}
                  <div className="absolute top-4 right-4">
                    {item.type === 'photo' ? (
                      <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                        历史照片
                      </div>
                    ) : (
                      <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                        科学绘图
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-dark-slate mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-gray-600 text-sm mb-3">
                    {item.description}
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{item.location}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setSelectedItem(null)}
            />

            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={modalVariants}
            >
              <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                {/* Modal header with image */}
                <div className="relative">
                  <div className="bg-gradient-to-br from-gray-200 to-gray-300 h-64 md:h-96 flex items-center justify-center text-gray-600">
                    <svg className="w-24 h-24 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="absolute top-6 right-6">
                    {selectedItem.type === 'photo' ? (
                      <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                        历史照片
                      </div>
                    ) : (
                      <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                        科学绘图
                      </div>
                    )}
                  </div>
                  <button
                    className="absolute top-6 left-6 bg-white/80 hover:bg-white text-dark-slate p-2 rounded-full shadow-lg transition-colors duration-200"
                    onClick={() => setSelectedItem(null)}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-8">
                  <h2 className="font-playfair text-3xl font-bold text-dark-slate mb-4">
                    {selectedItem.title}
                  </h2>

                  <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {selectedItem.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {selectedItem.date}
                    </div>
                  </div>

                  <p className="font-sans text-gray-700 text-base leading-relaxed mb-4">
                    <span className="font-semibold">简介：</span>{selectedItem.description}
                  </p>

                  <p className="font-sans text-gray-700 text-base leading-relaxed">
                    <span className="font-semibold">详细背景：</span>{selectedItem.details}
                  </p>
                </div>
                <div className="px-8 py-6 bg-gray-50 rounded-b-xl">
                  <button
                    className="bg-dark-slate text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors duration-200"
                    onClick={() => setSelectedItem(null)}
                  >
                    关闭
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
