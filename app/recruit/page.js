'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Recruit() {
  const positions = [
    {
      title: 'フロントエンドエンジニア',
      type: '正社員',
      description:
        'React、Next.jsを使用したWebアプリケーション開発を担当していただきます。',
      requirements: [
        'React/Next.jsでの開発経験2年以上',
        'HTML/CSS/JavaScriptの深い理解',
        'Gitを使用したチーム開発経験',
      ],
    },
    {
      title: 'バックエンドエンジニア',
      type: '正社員',
      description:
        'Node.js、Pythonを使用したサーバーサイド開発を担当していただきます。',
      requirements: [
        'Node.jsまたはPythonでの開発経験2年以上',
        'データベース設計・運用経験',
        'RESTful API設計経験',
      ],
    },
    {
      title: 'インフラエンジニア',
      type: '正社員',
      description:
        'AWSを中心としたクラウドインフラの設計・構築・運用を担当していただきます。',
      requirements: [
        'AWS環境での構築・運用経験2年以上',
        'Docker/Kubernetesの使用経験',
        'Infrastructure as Codeの実践経験',
      ],
    },
  ];

  const benefits = [
    '完全週休2日制（土日祝）',
    'フレックスタイム制',
    'リモートワーク可',
    '各種社会保険完備',
    '交通費全額支給',
    '書籍購入支援制度',
    '資格取得支援制度',
    '定期健康診断',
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
            採用情報
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            一緒に働く仲間を募集しています
          </motion.p>
        </div>
      </section>

      {/* Message */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              私たちと一緒に働きませんか？
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              最新の技術を使って社会に貢献したい、成長し続けたいという方を歓迎します。
              経験豊富なメンバーと共に、やりがいのあるプロジェクトに挑戦できる環境です。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Positions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 mb-12 text-center"
          >
            募集職種
          </motion.h2>

          <div className="space-y-8">
            {positions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {position.title}
                  </h3>
                  <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-medium">
                    {position.type}
                  </span>
                </div>
                <p className="text-gray-700 mb-4">{position.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">応募要件</h4>
                  <ul className="space-y-2">
                    {position.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 mb-12 text-center"
          >
            福利厚生
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg text-center"
              >
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-6"
          >
            ご応募・お問い合わせ
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl mb-8"
          >
            ご質問やご応募は、お問い合わせページからお気軽にご連絡ください
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
            >
              お問い合わせ
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
