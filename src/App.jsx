import { useState, useEffect, useRef, useCallback } from "react";

const MODAL_DATA = {
  amd: {
    img: "img/8.jpg", alt: "AMDモビリティ株式会社 受付", title: "AMDモビリティ株式会社",
    tags: ["オフィス", "受付"],
    needs: "来訪者に信頼感と安心感を与える受付空間を求められていました。企業の第一印象として、分かりやすく落ち着いた空間が必要でした。",
    period: "準備期間：約3か月\n施工期間：約1か月",
    points: ["大理石調の仕上げ材を使用し、上質感を演出", "間接照明を取り入れ、柔らかい印象に", "動線を整理し、初めての来訪者でも迷わない構成"],
    result: "受付の印象が向上し、来客対応がスムーズになりました。企業の顔としてふさわしい空間になったと評価されています。",
  },
  spartan: {
    img: "img/3.jpg", alt: "スパルタンレース・ジャパン ラウンジ", title: "スパルタンレース・ジャパン",
    tags: ["オフィス", "ラウンジ"],
    needs: "社内の交流が自然に生まれるラウンジを作りたいというご要望でした。強さの世界観を残しつつ、長く滞在できる居心地も必要でした。",
    period: "準備期間：約2.5か月\n施工期間：約1か月",
    points: ["無骨な素材感（黒・金属）に、木と照明で温かみを追加", "会話が始まりやすいカウンター中心のレイアウト", "写真映えする背景要素を要所に配置"],
    result: "社員同士の会話が増え、打ち合わせ以外の交流の場として定着しました。",
  },
  implot: {
    img: "img/1.png", alt: "インプロット・エージェント 執務室", title: "インプロット・エージェント",
    tags: ["オフィス", "執務室"],
    needs: "集中しやすい執務環境を優先しつつ、チーム連携も取りやすい配置が必要でした。",
    period: "準備期間：約4か月\n施工期間：約1.5か月",
    points: ["集中エリアと共有エリアを分け、働き方に合わせて使い分け", "視線と音を和らげる配置で、作業に没頭しやすい環境に", "落ち着いたトーンで統一し, 長時間でも疲れにくい印象に"],
    result: "作業効率が上がり、業務の切り替えもしやすくなったと好評です。",
  },
  toyouke: {
    img: "img/2.jpg", alt: "豊受スタンド 店舗", title: "豊受スタンド",
    tags: ["店舗", "和モダン"],
    needs: "テイクアウト中心のため、混雑時でも動きやすい厨房と受け渡し動線が必要でした。",
    period: "準備期間：約6か月\n施工期間：約2か月",
    points: ["作業効率を優先した厨房計画で、ピーク時もスムーズに", "伝統色を使いながら、古く見えない和モダンに整理", "視認性の高いサイン計画で、入口から迷わない導線に"],
    result: "少人数でも回せる運営になり、提供スピードが安定しました。",
  },
  roccoya: {
    img: "img/4.jpg", alt: "ろっこや着物 店舗", title: "ろっこや着物",
    tags: ["店舗", "物販"],
    needs: "敷居が高く見えないようにしつつ、着物の魅力が引き立つ売場にしたいというご相談でした。",
    period: "準備期間：約4か月\n施工期間：約1.5か月",
    points: ["木の什器で柔らかい印象を作り、入りやすさを演出", "商品が主役になる照明と背景のバランスを調整", "回遊しやすい動線で、自然に手に取れる売場に"],
    result: "若いお客様の来店が増え、滞在時間も長くなったと伺っています。",
  },
  flos: {
    img: "img/7.jpg", alt: "FLOS コンセプトスタジオ", title: "FLOS コンセプトスタジオ",
    tags: ["店舗", "照明"],
    needs: "照明そのものが主役になる空間を作りたいというご要望でした。",
    period: "準備期間：約2か月\n施工期間：約1か月",
    points: ["背景はシンプルに整え、光と器具が映える設計に", "商談スペースは落ち着いた距離感で、会話しやすく", "動線を整理し、展示の見え方が自然につながる構成"],
    result: "プロの方にも評価され、商談のしやすいショールームになりました。",
  },
};

function useScrollAnimation() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.08, rootMargin: "0px 0px -100px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function ScrollAnimate({ children, className = "", style = {} }) {
  const [ref, visible] = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(60px)",
        transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Header({ menuOpen, toggleMenu, closeMenu }) {
  const [logoHidden, setLogoHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setLogoHidden(current > lastScrollY.current && current > 100);
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const smoothScroll = (e, href) => {
    e.preventDefault();
    closeMenu();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 100, behavior: "smooth" });
    }
  };

  return (
    <>
      <header>
        <div className="MC_logo">
          <a href="index.html">
            <img
              src="img/logo_1.png"
              alt="MC Craft Logo"
              id="MC_Craft_logo"
              className={logoHidden ? "nav-hidden" : ""}
            />
          </a>
        </div>
      </header>

      <div className={`burger_menu${menuOpen ? " active" : ""}`} onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      <nav className={`nav${menuOpen ? " active" : ""}`}>
        <ul className="nav_ul">
          {[
            { href: "#head_para", label: "MCクラフトについて" },
            { href: "#showcase_title", label: "導入事例" },
            { href: "#flow-section", label: "サービスの流れ" },
            { href: "#review-title", label: "お客様の声" },
          ].map(({ href, label }) => (
            <li key={href} className="li">
              <a href={href} className="nav-link" onClick={(e) => smoothScroll(e, href)}>{label}</a>
            </li>
          ))}
          <li className="li">
            <a href="#contact_header" className="nav-link form" onClick={(e) => smoothScroll(e, "#contact_header")}>
              お問い合わせ
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

function Hero() {
  const smoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 100, behavior: "smooth" });
  };

  return (
    <main>
      <section className="hero">
        <div className="hero__inner">
          <div className="head_kv">
            <h1 className="reveal">共に、理想を未来へ</h1>
            <h2 className="reveal">理想の内装を早く、うまく、確実に実現する</h2>
            <h2 className="CTA_1 reveal">初めてのお客様でも、ご安心してご相談ください</h2>
            <div className="reveal">
              <button className="cta-button" onClick={(e) => smoothScroll(e, "#contact_header")}>今すぐ無料相談へ</button>
            </div>
          </div>

          <div className="hero__media">
            <div className="hero__edge hero__edge--left">
              <img src="img/left_3.png" alt="Key Visual Left Image-3" />
            </div>
            <div className="hero__col hero__col--left">
              <div className="hero__stack">
                <div className="hero__tile hero__tile--sm"><img src="img/left_1.png" alt="Key Visual Left Image-1" /></div>
                <div className="hero__tile hero__tile--md"><img src="img/left_2.png" alt="Key Visual Left Image-2" /></div>
              </div>
            </div>
            <div className="hero__center">
              <div className="hero__tile hero__tile--xl"><img src="img/kv.png" alt="メインビジュアル" /></div>
            </div>
            <div className="hero__col hero__col--right">
              <div className="hero__stack">
                <div className="hero__tile hero__tile--md"><img src="img/right_3.png" alt="Key Visual Right Image-3" /></div>
                <div className="hero__tile hero__tile--sm"><img src="img/right_1.png" alt="Key Visual Right Image-1" /></div>
              </div>
            </div>
            <div className="hero__edge hero__edge--right">
              <img src="img/right_2.png" alt="Key Visual Right Image-2" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function AboutSection() {
  return (
    <section id="head_para">
      <div className="section-wrapper">
        <ScrollAnimate className="left-content">
          <h2>MC Craftについて</h2>
          <div className="text-body">
            <p>
              MC Craftはオフィス・店舗の空間づくりを<br className="mobile_break tablet_break" />企画から施工まで一貫対応する内装の<br className="mobile_break tablet_break" />プロフェッショナルです。
              企画・設計・施工<br className="tablet_break" />までを<br className="mobile_break" />一貫して対応し、スピードと品質を<br className="mobile_break tablet_break" />両立します。
            </p>
            <ScrollAnimate>
              <div id="stats-container">
                <ul>
                  <li>350<span className="small"> +</span></li>
                  <li>年間実績</li>
                </ul>
                <ul>
                  <li>2014<span className="small"> 年</span></li>
                  <li>設立</li>
                </ul>
              </div>
            </ScrollAnimate>
          </div>
        </ScrollAnimate>
        <ScrollAnimate className="right-content">
          <img src="img/mc.png" alt="MC Craft Explanation" className="MC_Photo" />
        </ScrollAnimate>
      </div>
    </section>
  );
}

function MVVSection() {
  const items = [
    { title: "ミッション", text: '"どうすればできるか？を考え、\n創る会社。"' },
    { title: "ビジョン", text: '"ものづくり精神を探求しつづけ、\nワクワクする未来に導く。"' },
    { title: "バリュー", text: '"伝統NEXT、やってみよう！、\nなんとかする、ありがとう、\nちょっとおもしろく！"' },
  ];
  return (
    <section className="MVV-section">
      <div className="MVV">
        {items.map(({ title, text }, i) => (
          <ScrollAnimate key={title} className={`MVV-item mvv-animate`} style={{ transitionDelay: `${i * 0.15}s` }}>
            <h2>{title}</h2>
            <p>{text.split("\n").map((line, j) => <span key={j}>{line}<br /></span>)}</p>
          </ScrollAnimate>
        ))}
      </div>
    </section>
  );
}

function StrengthsSection() {
  const cards = [
    { title: "自社工場", img: "img/s_1.png", text: "製作から施工まで一貫対応。\n高品質とスピードを両立させる。" },
    { title: "コストの最適化", img: "img/s_2.png", text: "中間マージンを排除し、\n適正価格で高クオリティを実現。" },
    { title: "環境への配慮", img: "img/s_3.png", text: "資材リサイクルを徹底し、\nサステナブルな施工を行う。" },
    { title: "高い実行力", img: "img/s_4.png", text: "豊富なノウハウを活かし、\nあらゆる課題を確実に解決する。" },
  ];
  return (
    <ScrollAnimate className="strength-section">
      <h2 className="strength-title" id="strength-title">私たちの強み</h2>
      <ScrollAnimate>
        <section className="features-container">
          <div className="features-grid">
            {cards.map(({ title, img, text }, i) => (
              <article key={title} className="feature-card">
                <div className="feature-card__img">
                  <div className="feature-card__imgTitle"><p>{title}</p></div>
                  <figure className="feature-card__imgBody" style={{ opacity: 1, clipPath: "inset(0px 0px 0px 0px)" }}>
                    <img src={img} alt={title} />
                  </figure>
                </div>
                <div className="feature-card__body">
                  <p className="feature-card__bodyTxt">
                    {text.split("\n").map((line, j) => <span key={j}>{line}{j < text.split("\n").length - 1 && <br />}</span>)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollAnimate>
    </ScrollAnimate>
  );
}

function ShowcaseSection({ onCardClick }) {
  const leftCards = [
    { key: "amd", img: "img/8.jpg", alt: "AMD モビリティ", title: "AMDモビリティ株式会社", tags: ["オフィス", "受付"], desc: "大理石と光の演出で、企業の信頼感を演出。開放感のあるエントランスです。" },
    { key: "spartan", img: "img/3.jpg", alt: "Spartan Race JPN", title: "スパルタンレース・ジャパン", tags: ["オフィス", "ラウンジ"], desc: "無骨さと温かみを融合。交流を生むバーカウンター。" },
    { key: "implot", img: "img/1.png", alt: "Implot Agent", title: "インプロット・エージェント", tags: ["オフィス", "執務室"], desc: "生産性を高める機能的なレイアウト。落ち着いた色彩で集中しやすい執務空間に。" },
  ];
  const rightCards = [
    { key: "toyouke", img: "img/2.jpg", alt: "Toyouke Stand", title: "豊受スタンド", tags: ["店舗", "和モダン"], desc: "伝統色を用いたモダンなデザイン。清潔感と温かみのある空間です。" },
    { key: "roccoya", img: "img/4.jpg", alt: "Roccoya", title: "ろっこや着物", tags: ["店舗", "物販"], desc: "伝統美を引き立てる洗練された空間。木の什器が着物の美しさを引き立てます。" },
    { key: "flos", img: "img/7.jpg", alt: "FLOS", title: "FLOS コンセプトスタジオ", tags: ["店舗", "照明"], desc: "イタリアを代表する照明ブランド。器具がアートのように映える空間設計です。" },
  ];

  const ProjectCard = ({ cardKey, img, alt, title, tags, desc }) => (
    <ScrollAnimate>
      <div className="project-card" data-key={cardKey} onClick={() => onCardClick(cardKey)}>
        <img src={img} alt={alt} />
        <div className="hover-overlay">
          <div className="hover-content">
            <h3 className="project-title">{title}</h3>
            <div className="tag-row">
              {tags.map((t) => <span key={t} className="tag-pill">{t}</span>)}
            </div>
            <p className="project-desc">{desc}</p>
            <div className="project-more" aria-hidden="true">
              <span className="project-more__text">詳しく見る</span>
              <span className="project-more__arrow">→</span>
            </div>
          </div>
        </div>
      </div>
    </ScrollAnimate>
  );

  return (
    <>
      <ScrollAnimate>
        <h2 className="showcase_title" id="showcase_title">導入事例</h2>
        <h3 className="showcase_title_1">実際に手がけた空間をご紹介します</h3>
      </ScrollAnimate>
      <section className="works-section" id="showcase">
        <div className="works-grid">
          <div className="works-column left-col">
            {leftCards.map((c) => <ProjectCard key={c.key} cardKey={c.key} {...c} />)}
          </div>
          <div className="works-column right-col">
            {rightCards.map((c) => <ProjectCard key={c.key} cardKey={c.key} {...c} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function WorksModal({ modalKey, onClose }) {
  const d = modalKey ? MODAL_DATA[modalKey] : null;

  const handleCtaClick = (e) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const el = document.querySelector("#contact_header");
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 100, behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.classList.toggle("modal-open", !!modalKey);
    return () => document.body.classList.remove("modal-open");
  }, [modalKey]);

  if (!d) return null;

  return (
    <div className="works-modal is-open" id="worksModal" aria-hidden="false">
      <div className="works-modal__backdrop" onClick={onClose}></div>
      <div className="works-modal__panel" role="dialog" aria-modal="true" aria-label="導入事例の詳細">
        <button className="works-modal__close" type="button" aria-label="閉じる" onClick={onClose}>×</button>
        <div className="works-modal__grid">
          <div className="works-modal__left">
            <div className="works-modal__media">
              <img src={d.img} alt={d.alt || d.title} />
            </div>
            <div className="works-modal__meta">
              <div className="works-modal__metaMain">
                <h2 className="works-modal__title">{d.title}</h2>
                <div className="works-modal__tags">
                  {d.tags.map((t) => <span key={t} className="tag-pill">{t}</span>)}
                </div>
              </div>
              <div className="works-modal__metaSide">
                <div className="works-modal__metaLabel">期間</div>
                <p className="works-modal__metaText">{d.period}</p>
              </div>
            </div>
          </div>
          <div className="works-modal__right">
            <div className="works-modal__section">
              <h3 className="works-modal__h">ご要望・課題</h3>
              <p className="works-modal__p">{d.needs}</p>
            </div>
            <div className="works-modal__section">
              <h3 className="works-modal__h">設計・施工のポイント</h3>
              <ul className="works-modal__list">
                {d.points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
            <div className="works-modal__section">
              <h3 className="works-modal__h">完成後の変化</h3>
              <p className="works-modal__p">{d.result}</p>
            </div>
            <a className="works-modal__cta" href="#contact_header" onClick={handleCtaClick}>
              <span>無料相談へ</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowSection() {
  const steps = [
    { num: "1", title: "お問い合わせ", desc: "ご要望を伺い、計画の方向性を整理します。" },
    { num: "2", title: "現地調査", desc: "採寸と設備状況を確認します。" },
    { num: "3", title: "調査報告・要望確認", desc: "調査結果を共有し、細かなご希望を確認します。" },
    { num: "4", title: "プラン作成・概算提示", desc: "デザインプランと概算費用をご提示します。" },
    { num: "5", title: "調整・ご契約", desc: "ご予算に合わせて調整し、内容確定後にご契約。" },
    { num: "6", title: "工事・検査・お引渡し", desc: "工事から検査・引渡しまで一貫して対応します。" },
  ];

  const StepCard = ({ num, title, desc }) => (
    <ScrollAnimate>
      <div className="step-card">
        <div className="step-header">
          <span className="step-number">{num}</span>
          <h3 className="step-title">{title}</h3>
        </div>
        <p className="step-description">{desc}</p>
      </div>
    </ScrollAnimate>
  );

  return (
    <>
      <ScrollAnimate>
        <div id="flow-section">
          <h2>サービスの流れ</h2>
          <h3 className="flow_title_1">初めての方でも安心して<br className="mobile_break" />進められるプロセスです。</h3>
        </div>
      </ScrollAnimate>
      <div className="process-container">
        <div className="process-left">
          <div className="step-group">
            <StepCard {...steps[0]} />
            <StepCard {...steps[1]} />
          </div>
          <ScrollAnimate className="image-container">
            <img src="img/step_1.jpg" alt="データ分析" />
          </ScrollAnimate>
        </div>
        <div className="process-right">
          <div className="step-group">
            <StepCard {...steps[2]} />
            <StepCard {...steps[3]} />
          </div>
          <ScrollAnimate className="image-container">
            <img src="img/step_2.jpg" alt="打ち合わせ" />
          </ScrollAnimate>
        </div>
        <div className="process-bottom">
          <div className="step-group">
            <StepCard {...steps[4]} />
            <StepCard {...steps[5]} />
          </div>
          <ScrollAnimate className="image-container">
            <img src="img/step_3.jpg" alt="工事作業" />
          </ScrollAnimate>
        </div>
      </div>
    </>
  );
}

function ReviewsSection() {
  const railRef = useRef(null);
  const reviews = [
    { name: "Sunny Hills（微熱山丘）", tag: "店舗工事", text: "お店の前を通るだけで印象に残り、ブランドの世界観がしっかり伝わる空間になりました。" },
    { name: "AMDモビリティ株式会社", tag: "オフィス内装", text: "働きやすさとデザインのバランスが良く、来客対応もしやすいオフィスになりました。" },
    { name: "Implot Agent", tag: "オフィス内装", text: "集中しやすい環境になり、仕事の効率が以前より明らかに上がりました。" },
    { name: "Studio K クリエイティブ", tag: "オフィス内装", text: "社員が自然に集まる空間になり、オフィスの雰囲気がとても良くなりました。" },
    { name: "AND Gamer", tag: "店舗工事", text: "イベントでも使いやすく、お客様に強く印象に残る店舗になっています。" },
    { name: "FLOS ショールーム", tag: "店舗工事", text: "照明の魅力が伝わりやすく、商談もしやすい落ち着いた空間になりました。" },
    { name: "TOYOUKE STAND", tag: "店舗工事", text: "動線が良く、少人数でもスムーズに営業できるようになりました。" },
    { name: "KIMONO ROCCOYA（ろっこや）", tag: "店舗工事", text: "入りやすい雰囲気になり、若いお客様にも来ていただけるようになりました。" },
  ];

  const getNearestIndex = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 0;
    const cards = Array.from(rail.querySelectorAll(".review-card"));
    const left = rail.scrollLeft;
    let best = 0, bestDist = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft - left);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    return best;
  }, []);

  const scrollToIndex = useCallback((i) => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll(".review-card"));
    const idx = Math.max(0, Math.min(i, cards.length - 1));
    rail.scrollTo({ left: cards[idx].offsetLeft, behavior: "smooth" });
  }, []);

  return (
    <ScrollAnimate>
      <section className="voices" id="review-title">
        <div className="voices__inner">
          <div className="voices__intro">
            <h2 className="voices__title">お客様からの声</h2>
            <p className="voices__lead">実際のお客様からいただいた<br />声をご紹介します。</p>
          </div>
          <div className="voices__right">
            <div className="voices__rail" id="voicesRail" ref={railRef} aria-label="お客様の声 一覧">
              {reviews.map(({ name, tag, text }, i) => (
                <article key={i} className="review-card">
                  <h3 className="review-card__name">{name}</h3>
                  <span className="review-card__tag">{tag}</span>
                  <p className="review-card__text">{text}</p>
                </article>
              ))}
            </div>
            <div className="voices__controls" aria-hidden="true">
              <button className="voices__btn" type="button" aria-label="前へ" onClick={() => scrollToIndex(getNearestIndex() - 1)}>
                <span className="arrow arrow--left">‹</span>
              </button>
              <button className="voices__btn" type="button" aria-label="次へ" onClick={() => scrollToIndex(getNearestIndex() + 1)}>
                <span className="arrow arrow--right">›</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </ScrollAnimate>
  );
}

function CredentialsSection() {
  return (
    <ScrollAnimate className="cred_bg">
      <div className="credentails">
        <img src="img/security_action_1.png" alt="Security Action" />
        <h2>セキュリティアクション</h2>
        <p>基本的なセキュリティ対策を<br className="tablet_break" />実施しています。</p>

        <img src="img/iso.png" alt="ISO 27001" className="iso" />
        <h2>ISO 27001 認証</h2>
        <p>お客様の情報を安全に守ります。</p>

        <img src="img/SDG_1.png" alt="SDGs" />
        <h2>SDGs への取り組み</h2>
        <p>持続可能な活動に<br className="tablet_break" />取り組んでいます。</p>
      </div>
    </ScrollAnimate>
  );
}

function FiveImagesSection() {
  return (
    <div className="five_images">
      <h3 className="main-heading scroll-animate">あなたの理想を、<br className="mobile_break" />確かな技術で形に</h3>
      <p className="sub-heading scroll-animate">空間づくりを、デザインから施工まで<br className="mobile_break" />一貫してサポートします</p>
      <ScrollAnimate className="gallery-container">
        <img src="img/5_1.png" alt="木材を基調とした店舗内装" className="gallery-image five_one" />
        <img src="img/5_2.png" alt="モダンな店舗内装と商品陳列" className="gallery-image five_two" />
        <img src="img/five1.jpg" alt="作業員による施工の様子" className="gallery-image five_three" />
        <img src="img/5_3.png" alt="照明付きの陳列棚がある空間" className="gallery-image five_two" />
        <img src="img/5_4.png" alt="モダンな会議スペース" className="gallery-image five_one" />
      </ScrollAnimate>
    </div>
  );
}

function FAQSection() {
  const [openId, setOpenId] = useState(null);
  const faqs = [
    { id: 1, q: "オフィスの雰囲気を変えたいけど、どこから始めればいいですか？", a: "まずは今の悩みや理想を聞いて、一緒にレイアウトや色を決めます。" },
    { id: 2, q: "お店のデザインを変える時、店を閉める必要がありますか？", a: "スケジュールや広さに合わせて、店を開けたまま工事をすることも可能です。" },
    { id: 3, q: "デザインのイメージをうまく説明できるか心配ですが、大丈夫ですか？", a: "大丈夫です。簡単な質問に答えるだけで、理想のデザインを一緒に整理します。" },
    { id: 4, q: "オフィスのデザインを変えると、働きやすくなりますか？", a: "はい。家具の場所や照明を変えることで、集中しやすくなったり、話しやすくなったりします。" },
    { id: 5, q: "予算が少ないですが、相談してもいいですか？", a: "もちろんです。予算の中で一番いいデザインを提案します。" },
  ];

  const answerRefs = useRef({});

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <ScrollAnimate>
        <div className="faq_header">
          <h2>よくある質問</h2>
        </div>
      </ScrollAnimate>
      <div className="faq-wrapper">
        <div className="faq_3">
          <div className="container-block">
            {faqs.map(({ id, q, a }) => {
              const isOpen = openId === id;
              return (
                <ScrollAnimate key={id}>
                  <div className={`faq${isOpen ? " active" : ""}`} role="region" aria-expanded={isOpen}>
                    <button
                      className="faq-question-container"
                      role="button"
                      onClick={() => toggle(id)}
                    >
                      <span className="opening"><i className="fa-solid fa-angle-down"></i></span>
                      <span className="text-blk faq-questions">{q}</span>
                    </button>
                    <div
                      className="answer-box"
                      ref={(el) => (answerRefs.current[id] = el)}
                      style={{ maxHeight: isOpen ? (answerRefs.current[id]?.scrollHeight + "px") : "0" }}
                    >
                      <p className="text-blk faq-answer">{a}</p>
                    </div>
                  </div>
                </ScrollAnimate>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ project: "office", company: "", name: "", tel1: "", tel2: "", tel3: "", email: "", content: "" });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <ScrollAnimate className="contact_header" id="contact_header">
        <h2>お問い合わせフォーム</h2>
        <h3>お見積り・ご相談など、下記フォームより<br className="mobile_break" />お気軽にお問い合わせください</h3>
      </ScrollAnimate>
      <ScrollAnimate className="contact">
        <form id="consultation-form" onSubmit={handleSubmit}>
          <h2>ご相談フォーム</h2>

          <div className="grid-row">
            <div className="grid-label">
              <span className="badge">必須</span>
              <span className="label-text">プロジェクトの種類</span>
            </div>
            <div className="grid-input">
              <label className="radio-stack"><input type="radio" name="project" value="office" checked={form.project === "office"} onChange={handleChange} required />オフィス内装</label>
              <label className="radio-stack"><input type="radio" name="project" value="store" checked={form.project === "store"} onChange={handleChange} />店舗内装</label>
            </div>
          </div>

          <div className="grid-row">
            <div className="grid-label">
              <span className="badge">必須</span>
              <span className="label-text">会社名</span>
            </div>
            <div className="grid-input">
              <input type="text" name="company" placeholder="会社名を入力してください。" value={form.company} onChange={handleChange} required />
            </div>
          </div>

          <div className="grid-row">
            <div className="grid-label">
              <span className="badge-spacer"></span>
              <span className="label-text">お名前</span>
            </div>
            <div className="grid-input">
              <input type="text" name="name" placeholder="名前を入力してください。" value={form.name} onChange={handleChange} />
            </div>
          </div>

          <div className="grid-row">
            <div className="grid-label">
              <span className="badge">必須</span>
              <span className="label-text">電話番号</span>
            </div>
            <div className="grid-input phone-group">
              <input type="tel" name="tel1" maxLength="4" value={form.tel1} onChange={handleChange} required />
              <span className="hyphen">-</span>
              <input type="tel" name="tel2" maxLength="4" value={form.tel2} onChange={handleChange} required />
              <span className="hyphen">-</span>
              <input type="tel" name="tel3" maxLength="4" value={form.tel3} onChange={handleChange} required />
            </div>
          </div>

          <div className="grid-row">
            <div className="grid-label">
              <span className="badge">必須</span>
              <span className="label-text">メールアドレス</span>
            </div>
            <div className="grid-input">
              <input type="email" name="email" placeholder="メールアドレスを入力してください。" value={form.email} onChange={handleChange} required />
            </div>
          </div>

          <div className="grid-row no-border">
            <div className="grid-label">
              <span className="badge">必須</span>
              <span className="label-text">ご相談内容</span>
            </div>
            <div className="grid-input">
              <textarea name="content" rows="6" placeholder="お問い合わせ内容をお書きください。" value={form.content} onChange={handleChange} required></textarea>
            </div>
          </div>

          <div className="submit-button-area">
            <button type="submit">送信する</button>
          </div>
        </form>
      </ScrollAnimate>
    </>
  );
}

function Footer() {
  const smoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 100, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-info">
            <div className="footer-logo">
              <a href="index.html"><img src="img/logo_2.png" alt="MC CRAFT" /></a>
            </div>
            <div className="footer-address">
              <p>〒103-0007 東京都中央区日本橋浜町3-23-1<br />ACN日本橋リバーサイド2階</p>
              <p className="footer-phone">03-6264-8902</p>
            </div>
          </div>
          <div className="footer-nav">
            <ul>
              {[
                { href: "#head_para", label: "MCクラフトについて" },
                { href: "#showcase", label: "導入事例" },
                { href: "#flow-section", label: "サービスの流れ" },
                { href: "#review-title", label: "お客様の声" },
              ].map(({ href, label }) => (
                <li key={href}><a href={href} onClick={(e) => smoothScroll(e, href)}>&gt; {label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-action">
            <a href="#contact_header" className="footer-contact-btn" onClick={(e) => smoothScroll(e, "#contact_header")}>お問い合わせ</a>
          </div>
        </div>
        <div className="footer-copyright">
          <small>&copy; 2021 mc craft</small>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 1000);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      id="back-to-top"
      title="トップへ戻る"
      className={show ? "show" : ""}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <i className="fa-solid fa-arrow-up"></i>
    </button>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalKey, setModalKey] = useState(null);

  const toggleMenu = () => setMenuOpen((v) => !v);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  useEffect(() => {
    if (history.scrollRestoration) history.scrollRestoration = "manual";
  }, []);

  return (
    <>
      <Header menuOpen={menuOpen} toggleMenu={toggleMenu} closeMenu={closeMenu} />
      <Hero />
      <AboutSection />
      <MVVSection />
      <StrengthsSection />
      <ShowcaseSection onCardClick={setModalKey} />
      {modalKey && <WorksModal modalKey={modalKey} onClose={() => setModalKey(null)} />}
      <FlowSection />
      <ReviewsSection />
      <CredentialsSection />
      <FiveImagesSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <BackToTop />
    </>
  );
}
