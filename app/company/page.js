'use client';

import { motion } from 'framer-motion';

export default function Company() {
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
            会社概要
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            私たちについて
          </motion.p>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-8">企業理念</h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              私たちは、最新のテクノロジーと豊富な経験を活かし、
              お客様のビジネス成長を支援することを使命としています。
              常に革新を追求し、高品質なサービスを提供することで、
              社会に貢献していきます。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-8 rounded-lg"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">会社情報</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-b border-gray-200 pb-4">
                <dt className="text-sm font-medium text-gray-500 mb-2">会社名</dt>
                <dd className="text-lg text-gray-900">株式会社Company</dd>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <dt className="text-sm font-medium text-gray-500 mb-2">設立</dt>
                <dd className="text-lg text-gray-900">2020年4月1日</dd>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <dt className="text-sm font-medium text-gray-500 mb-2">資本金</dt>
                <dd className="text-lg text-gray-900">1億円</dd>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <dt className="text-sm font-medium text-gray-500 mb-2">代表者</dt>
                <dd className="text-lg text-gray-900">代表取締役社長 山田太郎</dd>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <dt className="text-sm font-medium text-gray-500 mb-2">所在地</dt>
                <dd className="text-lg text-gray-900">
                  〒100-0001 東京都千代田区
                </dd>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <dt className="text-sm font-medium text-gray-500 mb-2">従業員数</dt>
                <dd className="text-lg text-gray-900">150名</dd>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
