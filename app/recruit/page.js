'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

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
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">採用情報</h1>
            <p className="text-xl text-blue-100">
              一緒に働く仲間を募集しています
            </p>
          </motion.div>
        </div>
      </section>

      {/* Message */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              私たちと一緒に働きませんか？
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              最新の技術を使って社会に貢献したい、成長し続けたいという方を歓迎します。
              経験豊富なメンバーと共に、やりがいのあるプロジェクトに挑戦できる環境です。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Positions */}
      <section className="py-24 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center"
          >
            募集職種
          </motion.h2>

          <div className="max-w-5xl mx-auto space-y-8">
            {positions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="p-8 lg:p-12">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                      <CardTitle className="text-2xl md:text-3xl">
                        {position.title}
                      </CardTitle>
                      <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">
                        {position.type}
                      </span>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {position.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 lg:p-12 pt-0">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg">応募要件</h4>
                      <ul className="space-y-3">
                        {position.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-primary mt-1">•</span>
                            <span className="text-base text-muted-foreground">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center"
          >
            福利厚生
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 text-center">
                <p className="text-base font-medium">{benefit}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              ご応募・お問い合わせ
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              ご質問やご応募は、お問い合わせページからお気軽にご連絡ください
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-base px-8 py-6 h-auto">
                  お問い合わせ
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
