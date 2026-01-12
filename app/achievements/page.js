'use client';

import { motion } from 'framer-motion';

export default function Achievements() {
  const projects = [
    {
      title: '大手製造業向け生産管理システム',
      client: '製造業A社',
      period: '2025年1月 - 2025年12月',
      description:
        '生産計画から在庫管理まで一元管理できるシステムを構築。業務効率が30%向上しました。',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    },
    {
      title: 'ECサイト構築プロジェクト',
      client: '小売業B社',
      period: '2024年6月 - 2024年12月',
      description:
        'モバイルファーストのECサイトを構築。売上が前年比150%に増加しました。',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'Vercel'],
    },
    {
      title: '金融機関向けクラウド移行',
      client: '金融業C社',
      period: '2024年1月 - 2024年8月',
      description:
        'オンプレミスシステムをAWSへ移行。運用コストを40%削減しました。',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    },
    {
      title: '医療機関向け予約管理システム',
      client: '医療法人D',
      period: '2023年9月 - 2024年3月',
      description:
        'オンライン予約から診察記録まで管理できるシステムを開発。患者満足度が向上しました。',
      technologies: ['Vue.js', 'Firebase', 'Google Cloud'],
    },
  ];

  const stats = [
    { number: '200+', label: 'プロジェクト実績' },
    { number: '150+', label: 'クライアント数' },
    { number: '98%', label: '顧客満足度' },
    { number: '5年', label: '平均継続年数' },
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
            実績
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl"
          >
            これまでの主な実績をご紹介します
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
          >
            主なプロジェクト事例
          </motion.h2>

          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                  <span>クライアント: {project.client}</span>
                  <span>期間: {project.period}</span>
                </div>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
