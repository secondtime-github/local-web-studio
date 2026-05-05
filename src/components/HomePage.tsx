import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  Globe2,
  Handshake,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Store,
  Utensils,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const lineUrl = 'https://line.me/R/ti/p/@your-line-id';

const navLinks = [
  { href: '#service', label: 'できること', id: 'service' },
  { href: '#example', label: '制作例', id: 'example' },
  { href: '#plans', label: '料金プラン', id: 'plans' },
  { href: '#flow', label: '流れ', id: 'flow' },
  { href: '#faq', label: 'FAQ', id: 'faq' },
];

const painPoints = [
  {
    title: '情報があちこちに散らばっている',
    text: 'Instagram、グルメサイト、Googleマップだけでは、初めてのお客様が知りたい情報にすぐ届かないことがあります。',
  },
  {
    title: 'お店らしさが伝わりにくい',
    text: '写真、店主の想い、こだわりのメニューを1ページにまとめることで、雰囲気まで伝わる入口を作れます。',
  },
  {
    title: '大きな制作会社は少し重い',
    text: '小さく始めたいお店向けに、静的な1ページ制作へ絞って、相談しやすい価格と範囲にしています。',
  },
];

const services = [
  {
    icon: Store,
    title: 'お店の基本情報',
    text: '店名、紹介文、営業時間、定休日、支払い方法などを見やすく整理します。',
  },
  {
    icon: Utensils,
    title: 'メニューと価格',
    text: '看板メニュー、定食、コース、ドリンクなどを初めての方にも伝わる形で掲載します。',
  },
  {
    icon: MapPin,
    title: '住所・地図・アクセス',
    text: '住所、最寄り駅、Googleマップへのリンクをまとめて、来店前の不安を減らします。',
  },
  {
    icon: Camera,
    title: '写真の見せ方',
    text: '料理、外観、店内写真をスマートフォンでもきれいに見える配置へ整えます。',
  },
  {
    icon: Smartphone,
    title: 'SNS / LINE 導線',
    text: 'Instagram、LINE、電話番号など、普段使っている連絡先へ自然につなげます。',
  },
  {
    icon: ShieldCheck,
    title: '静的ページとして公開',
    text: '予約や会員管理を持たない、軽くて扱いやすい1ページとして制作します。',
  },
];

const plans = [
  {
    name: 'Basic',
    tag: 'まずは公式ページを持ちたいお店へ',
    price: '¥30,000〜¥50,000',
    description:
      '最小限の情報をまとめた、シンプルな1ページ制作です。',
    features: [
      '店舗紹介、メニュー概要、価格',
      '住所、営業時間、連絡先',
      'スマートフォン表示対応',
      'LINE / SNS へのリンク設置',
    ],
    note: '写真や文章はお店側でご用意ください。',
  },
  {
    name: 'Standard',
    tag: '内容をしっかり整えて公開したいお店へ',
    price: '¥70,000〜¥100,000',
    description:
      '情報量を増やし、ドメイン設定まで一緒に進める標準プランです。',
    features: [
      'Basic の内容すべて',
      'お客様の声、特別サービス、地図掲載',
      '写真整理と掲載順の提案',
      'ドメイン登録と公開設定のサポート',
    ],
    note: 'ドメイン費用と管理権限はお店側のご負担・ご管理です。',
    featured: true,
  },
  {
    name: 'Premium',
    tag: '多言語と公開後の調整まで必要なお店へ',
    price: '¥120,000〜¥180,000',
    description:
      '多言語対応、基本SEO、公開後の調整を含めた上位プランです。',
    features: [
      'Standard の内容すべて',
      '日本語・英語・中国語の3言語対応',
      'タイトル、説明文、OG、構造化データの基本SEO',
      '公開後2回までの調整・更新',
    ],
    note: '検索順位の保証、広告運用、継続的なデータ分析は含みません。',
  },
];

const flow = [
  {
    title: 'LINEで相談',
    text: 'お店の業態、掲載したい内容、予算感を簡単に伺います。',
  },
  {
    title: '素材と情報の整理',
    text: '写真、メニュー、営業時間、住所、SNSリンクなどを確認します。',
  },
  {
    title: '初稿制作',
    text: '静的な1ページとして、スマートフォンで見やすい形に組み立てます。',
  },
  {
    title: '確認と修正',
    text: '内容の誤りや表現を確認し、公開前に必要な修正を行います。',
  },
  {
    title: '公開',
    text: '公開作業を行い、必要に応じてドメイン接続もサポートします。',
  },
];

const supportedItems = [
  '静的な1ページWebサイト制作',
  '店舗情報、メニュー、価格、営業時間の掲載',
  'Googleマップ、SNS、LINE、電話への導線',
  'スマートフォン表示に合わせたレイアウト',
  'ドメイン登録と公開設定のサポート',
  '日英中の多言語ページ制作',
];

const excludedItems = [
  '席予約システム、空席管理、順番待ち機能',
  '顧客データ管理、売上管理、統計レポート',
  'オンライン注文、決済、会員ログイン',
  'グルメサイトやSNSの運用代行',
  '検索順位の保証、広告運用の代行',
  '大規模なWebシステム開発',
];

const faqs = [
  {
    question: '写真や文章がまだそろっていなくても相談できますか？',
    answer:
      '相談できます。Basic は素材をご用意いただく前提ですが、Standard 以上では掲載順や見せ方の整理も一緒に進めます。',
  },
  {
    question: 'ドメイン登録は代わりに管理してもらえますか？',
    answer:
      '登録作業はサポートしますが、費用の支払い、契約名義、管理権限はお店側で持っていただきます。将来の移管や継続管理で困らないためです。',
  },
  {
    question: '公開後にメニューや営業時間を変更したい場合は？',
    answer:
      'Premium は公開後2回までの調整を含みます。Basic と Standard、または2回を超える更新は内容を確認して別途お見積もりします。',
  },
  {
    question: '予約や注文の機能も作れますか？',
    answer:
      'このサービスでは対応していません。対象は、店舗紹介に必要な情報をまとめる静的な1ページWebサイトです。',
  },
  {
    question: 'SEO対策とは何をしてくれますか？',
    answer:
      'ページタイトル、説明文、OG情報、構造化データなど、検索エンジンに内容が伝わりやすい基本設定を行います。検索順位の保証はしていません。',
  },
  {
    question: '日本語・英語・中国語の3言語はどのプランですか？',
    answer:
      'Premium で対応します。翻訳文の最終確認は、お店側にもご協力いただきながら進めます。',
  },
];

const SectionHeading = ({
  eyebrow,
  title,
  text,
  inverse = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  inverse?: boolean;
}) => (
  <div className="mx-auto mb-12 max-w-3xl text-center">
    <p
      className={`mb-3 text-sm font-bold uppercase ${
        inverse ? 'text-[#f0c36a]' : 'text-[#9a5a2f]'
      }`}
    >
      {eyebrow}
    </p>
    <h2
      className={`text-3xl font-bold md:text-4xl ${
        inverse ? 'text-white' : 'text-[#1f2a24]'
      }`}
    >
      {title}
    </h2>
    {text && (
      <p
        className={`mt-4 text-base leading-8 md:text-lg ${
          inverse ? 'text-[#f3eee5]' : 'text-[#5d675f]'
        }`}
      >
        {text}
      </p>
    )}
  </div>
);

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', ...navLinks.map((link) => link.id)];

    const handleScroll = () => {
      let current = 'home';

      for (const section of sectionIds) {
        const element = document.getElementById(section);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.top <= 110) {
          current = section;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#e4ded2] bg-[#fffdf8]/95 px-5 py-4 backdrop-blur md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#214f3d] text-white">
            <Store className="h-5 w-5" />
          </span>
          <span className="text-base font-bold text-[#1f2a24] md:text-lg">
            飲食店の小さなWeb制作
          </span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-semibold md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`transition-colors ${
                activeSection === link.id
                  ? 'text-[#214f3d]'
                  : 'text-[#69746b] hover:text-[#214f3d]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={lineUrl}
            className="inline-flex items-center gap-2 rounded-lg bg-[#214f3d] px-4 py-2 font-bold text-white transition-colors hover:bg-[#183b2d]"
          >
            <MessageCircle className="h-4 w-4" />
            LINE相談
          </a>
        </div>

        <button
          className="rounded-lg border border-[#d9d2c6] p-2 text-[#1f2a24] md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="メニューを開閉"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-4 flex max-w-7xl flex-col gap-2 border-t border-[#e4ded2] pt-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-2 py-3 text-sm font-semibold text-[#344238] hover:bg-[#f3efe6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={lineUrl}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#214f3d] px-4 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              LINEで相談する
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section
    id="home"
    className="relative min-h-[82svh] overflow-hidden bg-[#1f2a24] px-5 py-20 text-white md:px-10 md:py-28"
  >
    <img
      src="/images/restaurant-web-example.png"
      alt="小さな飲食店の店内と定食の写真"
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-[#102018]/70" />
    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,32,24,0.95)_0%,rgba(16,32,24,0.78)_42%,rgba(16,32,24,0.2)_100%)]" />

    <div className="relative mx-auto flex min-h-[62svh] max-w-7xl items-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl"
      >
        <p className="mb-5 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm font-bold text-[#f4e7c6] backdrop-blur">
          <Handshake className="h-4 w-4" />
          近所の飲食店・小さなお店向け
        </p>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          飲食店の小さな
          <br />
          Web制作
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-9 text-[#f0eee8] md:text-xl">
          メニュー、営業時間、住所、SNSリンクまで。
          Instagramやグルメサイトだけでは伝わりにくいお店の魅力を、
          1ページの静的Webサイトにまとめます。
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={lineUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#f0c36a] px-6 py-4 text-base font-bold text-[#17251c] transition-colors hover:bg-[#ffd784]"
          >
            <MessageCircle className="h-5 w-5" />
            LINEで相談する
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#plans"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-white/10"
          >
            料金プランを見る
          </a>
        </div>

        <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 text-sm font-semibold text-[#f6f1e8] sm:grid-cols-3">
          {['Basic ¥30,000〜', 'スマホ表示対応', '静的1ページ制作'].map(
            (item) => (
              <div
                key={item}
                className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 backdrop-blur"
              >
                {item}
              </div>
            ),
          )}
        </div>
      </motion.div>
    </div>
  </section>
);

const Problems = () => (
  <section className="bg-[#fffdf8] px-5 py-20 md:px-10">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Why"
        title="お店の情報を、ひとつの入口にまとめる"
        text="SNSや口コミサイトは大切です。ただ、初めて来るお客様が確認したい情報を、店主の言葉とお店の雰囲気で伝える場所もあると安心です。"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {painPoints.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="rounded-lg border border-[#e4ded2] bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f2ead9] text-[#9a5a2f]">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-[#1f2a24]">{item.title}</h3>
            <p className="mt-3 leading-7 text-[#5d675f]">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Service = () => (
  <section id="service" className="bg-[#f4f0e8] px-5 py-20 md:px-10">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Service"
        title="掲載できる内容"
        text="作るのは、軽くて見やすい静的な単ページです。お客様が来店前に知りたい情報を中心に整理します。"
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="rounded-lg border border-[#ded6c7] bg-[#fffdf8] p-6"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#214f3d] text-white">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-[#1f2a24]">{item.title}</h3>
            <p className="mt-3 leading-7 text-[#5d675f]">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Example = () => (
  <section id="example" className="bg-[#fffdf8] px-5 py-20 md:px-10">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Example"
        title="制作イメージ"
        text="実在しない小料理・定食店を例に、単ページでどのように情報を見せるかを示します。"
      />

      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-lg border border-[#d8d0c0] bg-white shadow-xl"
        >
          <div className="flex items-center gap-2 border-b border-[#e7dfd1] bg-[#f6f1e8] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#d66a4b]" />
            <span className="h-3 w-3 rounded-full bg-[#e5b95a]" />
            <span className="h-3 w-3 rounded-full bg-[#5f9d75]" />
            <span className="ml-3 truncate text-xs font-semibold text-[#69746b]">
              koharu-teishoku.example
            </span>
          </div>
          <div className="grid md:grid-cols-[0.95fr_1.05fr]">
            <img
              src="/images/restaurant-web-example.png"
              alt="制作例に使う定食店の写真"
              className="h-72 w-full object-cover md:h-full"
            />
            <div className="space-y-6 p-6 md:p-8">
              <div>
                <p className="text-sm font-bold text-[#9a5a2f]">
                  小料理・定食
                </p>
                <h3 className="mt-2 text-3xl font-bold text-[#1f2a24]">
                  こはる食堂
                </h3>
                <p className="mt-4 leading-7 text-[#5d675f]">
                  季節の小鉢と焼き魚を中心に、毎日通える昼定食を用意しています。
                </p>
              </div>

              <div className="grid gap-3 text-sm">
                <div className="flex items-center gap-3 rounded-lg bg-[#f6f1e8] p-3">
                  <Clock className="h-4 w-4 text-[#214f3d]" />
                  <span>11:30 - 14:30 / 17:30 - 21:00</span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-[#f6f1e8] p-3">
                  <MapPin className="h-4 w-4 text-[#214f3d]" />
                  <span>東京都内・駅から徒歩4分</span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-[#f6f1e8] p-3">
                  <Utensils className="h-4 w-4 text-[#214f3d]" />
                  <span>焼き魚定食 ¥1,200 / 日替わり定食 ¥1,000</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-5"
        >
          {[
            {
              icon: Star,
              title: '写真と情報を同じ流れで見せる',
              text: '雰囲気、メニュー、営業時間、地図まで、スマートフォンで自然に読める順番に整えます。',
            },
            {
              icon: Globe2,
              title: 'SNSや地図への橋渡し',
              text: 'Webページを入口にして、Instagram、Googleマップ、LINEなど既存の窓口へつなげます。',
            },
            {
              icon: Search,
              title: '店名検索で伝わる情報を用意',
              text: '検索結果やSNS共有で見えるタイトル、説明文、画像情報も基本設定します。',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-[#e4ded2] bg-white p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#edf4ee] text-[#214f3d]">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1f2a24]">{item.title}</h3>
                  <p className="mt-2 leading-7 text-[#5d675f]">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

const Plans = () => (
  <section id="plans" className="bg-[#f4f0e8] px-5 py-20 md:px-10">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Plans"
        title="3つの料金プラン"
        text="まず小さく公開したい場合から、多言語・基本SEOまで必要な場合まで、制作範囲で選べます。"
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className={`relative rounded-lg border bg-white p-6 shadow-sm ${
              plan.featured
                ? 'border-[#214f3d] ring-2 ring-[#214f3d]/15'
                : 'border-[#ded6c7]'
            }`}
          >
            {plan.featured && (
              <div className="absolute -top-3 left-6 rounded-lg bg-[#214f3d] px-3 py-1 text-xs font-bold text-white">
                おすすめ
              </div>
            )}
            <p className="text-sm font-bold text-[#9a5a2f]">{plan.tag}</p>
            <h3 className="mt-3 text-2xl font-bold text-[#1f2a24]">
              {plan.name}
            </h3>
            <p className="mt-3 text-3xl font-bold text-[#214f3d]">
              {plan.price}
            </p>
            <p className="mt-4 min-h-14 leading-7 text-[#5d675f]">
              {plan.description}
            </p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm text-[#344238]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#214f3d]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-lg bg-[#f6f1e8] p-3 text-xs leading-6 text-[#69746b]">
              {plan.note}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Flow = () => (
  <section id="flow" className="bg-[#fffdf8] px-5 py-20 md:px-10">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Flow"
        title="制作の流れ"
        text="副業として一件ずつ丁寧に進めるため、最初の相談で制作範囲と必要な素材を確認します。"
      />
      <div className="grid gap-4 md:grid-cols-5">
        {flow.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            className="rounded-lg border border-[#e4ded2] bg-white p-5"
          >
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#f0c36a] text-sm font-bold text-[#17251c]">
              {index + 1}
            </div>
            <h3 className="font-bold text-[#1f2a24]">{step.title}</h3>
            <p className="mt-2 text-sm leading-7 text-[#5d675f]">
              {step.text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Scope = () => (
  <section id="scope" className="bg-[#1f2a24] px-5 py-20 text-white md:px-10">
    <div className="mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Scope"
        title="対応範囲をはっきりさせています"
        text="このサービスは、飲食店の紹介に必要な情報をまとめる静的サイト制作です。運用システムやデータ処理は対象外です。"
        inverse
      />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-white/15 bg-white/8 p-6">
          <div className="mb-5 flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-[#f0c36a]" />
            <h3 className="text-2xl font-bold">できること</h3>
          </div>
          <ul className="space-y-3">
            {supportedItems.map((item) => (
              <li key={item} className="flex gap-3 text-[#f3eee5]">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#f0c36a]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-white/15 bg-white/8 p-6">
          <div className="mb-5 flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-[#f0c36a]" />
            <h3 className="text-2xl font-bold">含まれないこと</h3>
          </div>
          <ul className="space-y-3">
            {excludedItems.map((item) => (
              <li key={item} className="flex gap-3 text-[#f3eee5]">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#f0c36a]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Faq = () => {
  const [expandedId, setExpandedId] = useState(0);

  return (
    <section id="faq" className="bg-[#fffdf8] px-5 py-20 md:px-10">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="よくある質問"
          text="相談前に気になりやすい点をまとめました。"
        />
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isExpanded = expandedId === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-lg border border-[#e4ded2] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? -1 : index)}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                >
                  <span className="font-bold text-[#1f2a24]">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    className="text-[#214f3d]"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-[#e4ded2]"
                    >
                      <p className="p-5 leading-8 text-[#5d675f]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const FinalCta = () => (
  <section className="bg-[#f4f0e8] px-5 py-20 md:px-10">
    <div className="mx-auto max-w-5xl rounded-lg bg-[#214f3d] px-6 py-12 text-center text-white md:px-12">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-white/15">
        <MessageCircle className="h-6 w-6" />
      </div>
      <h2 className="mt-6 text-3xl font-bold md:text-4xl">
        まずはLINEで、掲載したい内容を聞かせてください。
      </h2>
      <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#edf4ee]">
        まだ写真や文章がそろっていなくても大丈夫です。お店に合うプランと、
        先に用意するとよい情報を整理してお伝えします。
      </p>
      <a
        href={lineUrl}
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-[#f0c36a] px-6 py-4 font-bold text-[#17251c] transition-colors hover:bg-[#ffd784]"
      >
        <MessageCircle className="h-5 w-5" />
        LINEで相談する
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-[#e4ded2] bg-[#fffdf8] px-5 py-8 md:px-10">
    <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-[#69746b] md:flex-row md:items-center md:justify-between">
      <p className="font-semibold text-[#1f2a24]">
        飲食店の小さなWeb制作
      </p>
      <p>静的な1ページ制作。予約・顧客管理・決済機能は含みません。</p>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fffdf8] font-sans text-[#1f2a24] selection:bg-[#f0c36a]/40">
      <Navigation />
      <Hero />
      <Problems />
      <Service />
      <Example />
      <Plans />
      <Flow />
      <Scope />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  );
}
