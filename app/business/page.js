'use client';

import { motion } from 'framer-motion';

export default function Business() {
  const services = [
    {
      title: 'システム開発',
      description:
        'Webアプリケーション、モバイルアプリ、業務システムなど、お客様のニーズに合わせた最適なシステムを開発します。',
      features: [
        'フルスタック開発',
        'モバイルアプリ開発',
        '業務システム開発',
        'API開発・連携',
      ],
    },
    {
      title: 'コンサルティング',
      description:
        'IT戦略立案から業務改善まで、豊富な経験とノウハウで企業のデジタルトランスフォーメーションを支援します。',
      features: [
        'IT戦略立案',
        '業務プロセス改善',
        'システム選定支援',
        'プロジェクト管理',
      ],
    },
    {
      title: 'クラウドソリューション',
      description:
        'AWS、Azure、GCPなど主要クラウドプラットフォームを活用し、柔軟でスケーラブルなシステム環境を構築します。',
      features: [
        'クラウド移行支援',
        'インフラ設計・構築',
        '運用保守サポート',
        'セキュリティ対策',
      ],
    },
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-4"
          >
            事業内容
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            幅広い分野で高品質なサービスを提供
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-lg overflow-hidden"
              >
                <div className="p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-700 mb-6">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
