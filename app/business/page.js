'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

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
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">事業内容</h1>
            <p className="text-xl text-blue-100">
              幅広い分野で高品質なサービスを提供
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="p-8 lg:p-12 space-y-6">
                    <CardTitle className="text-3xl md:text-4xl">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-lg leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 lg:p-12 pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                          <span className="text-base text-muted-foreground">{feature}</span>
                        </div>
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
