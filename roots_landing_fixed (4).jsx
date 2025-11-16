"use client";
import { useEffect, useState } from "react";
import { Newspaper, ShoppingBag, Mail } from "lucide-react";

const SITE = {
  title: "ルートの探究室",
  subtitle: "ガジェット系YouTuber",
  backgroundUrl: "",
  avatarUrl: "/mnt/data/562d4d12-6b00-4651-9ed9-0d050553c5e1.png",
  links: {
    x: "https://x.com/root20040425",
    youtube: "https://www.youtube.com/@%E3%83%AB%E3%83%BC%E3%83%88%E3%81%AE%E6%8E%A2%E7%A9%B6%E5%AE%A4-root",
    tiktok: "https://www.tiktok.com/@user1276368162705",
    newsPage: "#",
    mbti: "https://www.16personalities.com/ja/%E7%B5%90%E6%9E%9C/isfp-t/m/uhtn2rme2?utm_source=results-turbulent-adventurer&utm_medium=email&utm_campaign=ja&utm_content=view-results",
  },
  news: [
    { date: "2025-11-05", text: "サイトを公開しました。", url: "#" },

  ],
  profile: {
    name: "ルートの探究室",
    birth: "2004年4月25日",
    from: "新潟県",
    mbti: "冒険家（ISFP）",
    traits: "内向型 93%・現実型 65%・感情型 55%・探索型 86%・激動型 83%",
    edu: [
      "地元の小学校・中学校 入学 卒業",
      "地元の全日制普通科高校 入学 卒業",
      "私立大学 電気電子工学科 在籍",
    ],
  },
  shop: {
    title: "Yahooフリマ",
    subtitle: "動画で使用した物が販売されているかも…？",
    url: "https://paypayfleamarket.yahoo.co.jp/user/p6255088",
  },
  about: {
    title: "こちらをクリック",
    url: "#about",
  },
  contact: {
    email: "ru.tonotankyushitu.info@gmail.com",
  },
} as const;

function useHashRoute() {
  const [hash, setHash] = useState(typeof window !== "undefined" ? window.location.hash : "");
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash;
}

export default function AppRouter() {
  const hash = useHashRoute();
  if (hash === "#about") return <AboutPage />;
  return <RootsLanding />;
}

function RootsLanding() {
  const newsToShow = SITE.news.slice(0, 3);

  return (
    <div className="min-h-screen w-full text-gray-900">
      <Background />

      <header className="pt-16 pb-8">
        <div className="max-w-screen-md mx-auto px-4 text-center">
          <AvatarBlock />
          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-wide">{SITE.title}</h1>
          <p className="mt-2 text-gray-600 font-medium">{SITE.subtitle}</p>
          <SocialLinks />
        </div>
      </header>

      <section className="py-8">
        <div className="max-w-screen-md mx-auto px-4">
          <SectionTitle icon={<Newspaper className="h-6 w-6" />} text="NEWS" />
          <div className="mt-4 grid gap-4">
            {newsToShow.map((n, i) => (
              <a key={i} href={n.url} className="block rounded-2xl bg-white/80 backdrop-blur shadow-sm ring-1 ring-black/5 p-4 hover:bg-gray-50 transition">
                <div className="text-xs text-gray-500">{n.date}</div>
                <div className="mt-1 font-medium text-gray-900">{n.text}</div>
              </a>
            ))}
          </div>
          <div className="mt-4 text-center">
            <a href={SITE.links.newsPage} className="rounded-2xl px-6 py-2 text-sm shadow ring-1 ring-black/10 bg-white hover:bg-gray-50 inline-block">
              もっと見る
            </a>
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="max-w-screen-md mx-auto px-4">
          <SectionTitle text="プロフィール" />
          <div className="mt-4 rounded-2xl bg-white/80 backdrop-blur shadow-sm ring-1 ring-black/5 p-6">
            <dl className="grid gap-4">
              <Row term="名前" desc={SITE.profile.name} />
              <Row term="生年月日" desc={SITE.profile.birth} />
              <Row term="出身地" desc={SITE.profile.from} />
              <Row term="性格タイプ" desc={<a href={SITE.links.mbti} target="_blank" rel="noopener noreferrer" className="text-emerald-600 underline">{SITE.profile.mbti}</a>} />
              <Row term="性格特性" desc={SITE.profile.traits} />
              <Row
                term="経歴"
                desc={
                  <ul className="list-disc pl-5 space-y-1">
                    {SITE.profile.edu.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                }
              />
            </dl>
          </div>
        </div>
      </section>

      <ShopSection />
      <AboutSection />
      <ContactBlock />
      <Footer />
    </div>
  );
}

function AboutPage() {
  return (
    <div className="min-h-screen w-full text-gray-900">
      <Background />
      <header className="pt-16 pb-6">
        <div className="max-w-screen-md mx-auto px-4 text-center">
          <AvatarBlock />
          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-wide">当サイトについて</h1>
        </div>
      </header>
      <main className="pb-12">
        <div className="max-w-screen-md mx-auto px-4">
          <div className="rounded-2xl bg-white/80 backdrop-blur shadow-sm ring-1 ring-black/5 p-6 leading-relaxed space-y-4">
            <p>当サイトは残念ながら私が電気電子工学科でHTMLやCSSの知見がないため、チャッピー曰くchatGPTと共同作業で製作しました。</p>
            <p>サーバーを出費するほど現在お金を稼いでいないのでGit Hubのサーバーを利用して公開しました。</p>
            <p>以上<br />ルートの探究室</p>
          </div>
          <div className="text-center mt-6">
            <a href="#" className="inline-flex items-center justify-center rounded-2xl bg-gray-900 text-white px-6 py-3 text-lg font-semibold shadow hover:opacity-90">トップへ戻る</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ShopSection() {
  return (
    <section className="pb-8">
      <div className="max-w-screen-md mx-auto px-4 text-center">
        <SectionTitle text="shop" />
        <p className="mt-2 text-sm text-gray-600">{SITE.shop.subtitle}</p>
        <a href={SITE.shop.url} className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-lg font-semibold shadow ring-1 ring-black/10 hover:bg-gray-50">
          <ShoppingBag className="h-5 w-5" /> {SITE.shop.title}
        </a>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="pb-8">
      <div className="max-w-screen-md mx-auto px-4 text-center">
        <SectionTitle text="このサイトについて" />
        <a href={SITE.about.url} className="mt-4 inline-block rounded-2xl bg-white px-6 py-3 text-lg font-semibold shadow ring-1 ring-black/10 hover:bg-gray-50">
          {SITE.about.title}
        </a>
      </div>
    </section>
  );
}

function ContactBlock() {
  return (
    <section id="contact" className="pb-20">
      <div className="max-w-screen-md mx-auto px-4">
        <SectionTitle text="contact" />
        <div className="mt-4 rounded-2xl bg-white/80 backdrop-blur shadow-sm ring-1 ring-black/5 p-6 text-sm">
          <p>
            <strong>メールアドレス：</strong>
            <br />
            <a href={`mailto:${SITE.contact.email}`} className="font-mono text-gray-900 underline">
              {SITE.contact.email}
            </a>
          </p>
          <ul className="mt-4 list-disc pl-5 space-y-1">
            <li>お名前（あれば企業名）</li>
            <li>ご連絡先（メールアドレスでお願いします）</li>
            <li>ご用件（企業案件・動画への質問や要望など）</li>
            <li>その他のご質問、ご意見、ご要望、苦情等</li>
          </ul>
          <p className="mt-4 text-xs text-gray-500 leading-relaxed">
            上記をご記入の上、メールにてご連絡ください。返信が遅れる場合や対応できない場合もございますのでご了承ください。
          </p>
          <div className="text-center mt-6">
            <a href={`mailto:${SITE.contact.email}`} className="inline-flex items-center gap-2 rounded-2xl bg-gray-900 text-white px-6 py-3 text-lg font-semibold shadow hover:opacity-90">
              <Mail className="h-5 w-5" /> お問い合わせ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="pb-10 text-center text-xs text-gray-500">© {new Date().getFullYear()} {SITE.title}</footer>;
}

function Background() {
  return <div className="fixed inset-0 -z-10 bg-gradient-to-b from-emerald-50 via-white to-white" />;
}

function AvatarBlock() {
  return (
    <div className="mx-auto h-40 w-40 rounded-3xl shadow-md overflow-hidden ring-1 ring-black/5 bg-white grid place-items-center">
      {SITE.avatarUrl ? <img src={SITE.avatarUrl} alt="avatar" className="h-full w-full object-cover" /> : <span className="text-sm text-gray-500">アイコン画像</span>}
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <SocialIcon label="X" href={SITE.links.x} svg={XIcon} />
      <SocialIcon label="YouTube" href={SITE.links.youtube} svg={YoutubeIcon} />
      <SocialIcon label="TikTok" href={SITE.links.tiktok} svg={TikTokIcon} />
    </div>
  );
}

function SectionTitle({ text, icon }: { text: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 justify-center">
      {icon}
      <h2 className="text-2xl font-bold tracking-wide">{text}</h2>
      <div className="h-px bg-gray-200 flex-1" />
    </div>
  );
}

function Row({ term, desc }: { term: string; desc: React.ReactNode }) {
  return (
    <div className="grid sm:grid-cols-[120px_1fr] gap-2">
      <dt className="text-gray-500 text-sm pt-1">• {term}</dt>
      <dd>{desc}</dd>
    </div>
  );
}

function SocialIcon({ label, href, svg: Svg }: { label: string; href: string; svg: any }) {
  return (
    <a href={href} className="group inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-white shadow ring-1 ring-black/5 hover:-translate-y-0.5 transition transform" aria-label={label}>
      <Svg className="h-6 w-6" />
    </a>
  );
}

function XIcon(props: any) {
  return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M18.3 2H21l-7.5 8.6L22 22h-6.9l-5.4-6.8L3.8 22H2l8-9.1L2.4 2H9l5 6.2L18.3 2z" /></svg>;
}
function YoutubeIcon(props: any) {
  return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M23.5 6.2a4 4 0 0 0-2.8-2.8C18.9 3 12 3 12 3s-6.9 0-8.7.4A4 4 0 0 0 .5 6.2 41 41 0 0 0 0 12a41 41 0 0 0 .5 5.8 4 4 0 0 0 2.8 2.8C5.1 21 12 21 12 21s6.9 0 8.7-.4a4 4 0 0 0 2.8-2.8A41 41 0 0 0 24 12a41 41 0 0 0-.5-5.8zM9.7 15.5v-7L16 12l-6.3 3.5z" /></svg>;
}
function TikTokIcon(props: any) {
  return <svg viewBox="0 0 48 48" fill="currentColor" {...props}><path d="M37 16.9a13 13 0 0 1-7.7-4.9v14.8a9.2 9.2 0 1 1-7.9-9v5.6a3.6 3.6 0 1 0 2.8 3.5V5h5.2a13.1 13.1 0 0 0 7.6 8.4v3.5z" /></svg>;
}
