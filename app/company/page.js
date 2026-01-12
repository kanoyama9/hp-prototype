'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/Card';

export default function Company() {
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
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">会社概要</h1>
            <p className="text-xl text-blue-100">
              私たちについて
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Philosophy */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">企業理念</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              私たちは、最新のテクノロジーと豊富な経験を活かし、
              お客様のビジネス成長を支援することを使命としています。
              常に革新を追求し、高品質なサービスを提供することで、
              社会に貢献していきます。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-24 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">会社情報</h2>
            <Card>
              <CardContent className="p-8 lg:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3 border-b pb-6 md:border-b-0 md:pb-0">
                    <dt className="text-sm font-medium text-muted-foreground">会社名</dt>
                    <dd className="text-lg font-medium">株式会社Company</dd>
                  </div>
                  <div className="space-y-3 border-b pb-6 md:border-b-0 md:pb-0">
                    <dt className="text-sm font-medium text-muted-foreground">設立</dt>
                    <dd className="text-lg font-medium">2020年4月1日</dd>
                  </div>
                  <div className="space-y-3 border-b pb-6 md:border-b-0 md:pb-0">
                    <dt className="text-sm font-medium text-muted-foreground">資本金</dt>
                    <dd className="text-lg font-medium">1億円</dd>
                  </div>
                  <div className="space-y-3 border-b pb-6 md:border-b-0 md:pb-0">
                    <dt className="text-sm font-medium text-muted-foreground">代表者</dt>
                    <dd className="text-lg font-medium">代表取締役社長 山田太郎</dd>
                  </div>
                  <div className="space-y-3 border-b pb-6 md:border-b-0 md:pb-0">
                    <dt className="text-sm font-medium text-muted-foreground">所在地</dt>
                    <dd className="text-lg font-medium">
                      〒100-0001 東京都千代田区
                    </dd>
                  </div>
                  <div className="space-y-3">
                    <dt className="text-sm font-medium text-muted-foreground">従業員数</dt>
                    <dd className="text-lg font-medium">150名</dd>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
