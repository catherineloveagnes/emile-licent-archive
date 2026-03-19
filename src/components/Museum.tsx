export default function Museum() {
  return (
    <section id="museum" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-dark-slate mb-12 text-center">
          天津北疆博物院
        </h2>

        {/* Museum building image */}
        <div className="museum-image mb-16 rounded-lg overflow-hidden shadow-2xl vintage-frame">
          <img
            src="/images/expedition/museum-building-1925.png"
            alt="北疆博物院（Hoangho-Paiho Museum）旧址"
            className="w-full h-80 md:h-96 object-cover vintage-photo"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-museum-dark/20 to-transparent pointer-events-none"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="content">
            <h3 className="font-playfair text-3xl font-semibold text-dark-slate mb-6">
              创建历史
            </h3>
            <p className="font-sans text-gray-700 text-base leading-relaxed mb-6">
              1922年，在桑志华牧师的不懈努力下，北疆博物院（法文名称：Musée Hoangho-Paiho，意为黄河白河博物馆）在天津正式成立。这是中国北方地区建立的第一座自然历史博物馆，也是中国最早建立的博物馆之一。
            </p>

            <p className="font-sans text-gray-700 text-base leading-relaxed mb-6">
              博物院建筑采用欧式风格设计，内部设有地质、古生物、植物、动物等多个展厅，收藏了桑志华在华北、东北、蒙古高原等地区采集的大量标本，总数超过20万件。
            </p>

            <h3 className="font-playfair text-3xl font-semibold text-dark-slate mb-6 mt-10">
              使命与理念
            </h3>
            <p className="font-sans text-gray-700 text-base leading-relaxed mb-6">
              北疆博物院的创建秉承了「把科学带给中国，让中国了解世界」的理念，致力于科学研究、标本收藏、科学普及和国际交流。博物院不仅是科学研究的基地，也是向公众传播科学知识的重要场所。
            </p>

            <div className="bg-gray-100 p-6 rounded-lg border-l-4 border-gray-500">
              <blockquote className="font-playfair italic text-lg text-dark-slate">
                "科学没有国界，知识属于全人类"
              </blockquote>
              <cite className="font-sans text-sm text-gray-600 mt-2 block">
                — 桑志华
              </cite>
            </div>
          </div>

          <div className="details">
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <h4 className="font-playfair text-xl font-semibold text-dark-slate mb-6">
                馆藏特色
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-gray-500 mr-3">•</span>
                  <span className="font-sans text-gray-700">地质矿物标本：涵盖华北地区主要地质构造</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-500 mr-3">•</span>
                  <span className="font-sans text-gray-700">古生物化石：上新世至更新世哺乳动物化石</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-500 mr-3">•</span>
                  <span className="font-sans text-gray-700">植物标本：北方地区植物资源调查</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-500 mr-3">•</span>
                  <span className="font-sans text-gray-700">动物标本：哺乳动物、鸟类、昆虫等</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-500 mr-3">•</span>
                  <span className="font-sans text-gray-700">考古文物：新石器时代文化遗物</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h4 className="font-playfair text-xl font-semibold text-dark-slate mb-6">
                学术价值
              </h4>
              <p className="font-sans text-gray-700 text-base leading-relaxed">
                北疆博物院的收藏为研究华北平原的地质历史、生物演化、环境变迁等提供了宝贵的第一手资料，其收藏规模和学术价值在当时远东地区首屈一指。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
