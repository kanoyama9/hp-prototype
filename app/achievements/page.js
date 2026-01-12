'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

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
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">実績</h1>
            <p className="text-xl text-blue-100">
              これまでの主な実績をご紹介します
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-3"
              >
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-base text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center"
          >
            主なプロジェクト事例
          </motion.h2>

          <div className="max-w-5xl mx-auto space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="p-8 lg:p-12 space-y-6">
                    <CardTitle className="text-2xl md:text-3xl">
                      {project.title}
                    </CardTitle>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <span className="font-medium">クライアント:</span>
                        {project.client}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="font-medium">期間:</span>
                        {project.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8 lg:p-12 pt-0 space-y-6">
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-4 py-1.5 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
