import React from 'react';

import AboutFamilyNav from '@site/src/components/AboutFamilyNav';
import LangToggle from '@site/src/components/LangToggle';
import NewsletterSignup from '@site/src/components/NewsletterSignup';

const CARD_CSS = `
  .bcard {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    min-height: 80vh;
    padding: 2.5rem 1rem 2rem;
    justify-content: center;
  }
  .bcard-avatar {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 1.2rem;
    border: 3px solid var(--ifm-color-primary);
  }
  .bcard-name {
    font-size: 2rem;
    font-weight: 700;
    margin: 0;
    line-height: 1.2;
  }
  .bcard-name-cn {
    font-size: 1.1rem;
    color: var(--ifm-color-primary-light);
    margin-top: 0.2rem;
  }
  .bcard-title {
    font-size: 1.1rem;
    margin-top: 1.2rem;
    color: var(--ifm-color-primary);
  }
  .bcard-title a {
    color: var(--ifm-color-primary);
    text-decoration: none;
  }
  .bcard-tagline {
    font-size: 0.95rem;
    color: #666;
    margin-top: 0.3rem;
  }
  [data-theme='dark'] .bcard-tagline {
    color: #aaa;
  }
  .bcard-prev {
    margin-top: 1.2rem;
    font-size: 0.85rem;
    color: #888;
    line-height: 1.7;
  }
  [data-theme='dark'] .bcard-prev {
    color: #999;
  }
  .bcard-prev-label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 0.2rem;
    color: #aaa;
  }
  .bcard-projects {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    margin-top: 1.4rem;
    font-size: 0.9rem;
    line-height: 1.5;
  }
  .bcard-projects .bcard-project-name {
    font-weight: 600;
    color: var(--ifm-font-color-base);
  }
  .bcard-projects .bcard-project-desc {
    color: #666;
  }
  [data-theme='dark'] .bcard-projects .bcard-project-desc {
    color: #aaa;
  }
  .bcard-projects a {
    color: var(--ifm-color-primary);
    text-decoration: none;
    font-size: 0.85rem;
  }
  .bcard-projects a:hover {
    text-decoration: underline;
  }
  .bcard-social {
    display: flex;
    gap: 1.2rem;
    margin-top: 1.4rem;
    flex-wrap: wrap;
    justify-content: center;
  }
  .bcard-social a {
    color: var(--ifm-color-primary);
    text-decoration: none;
    font-size: 0.9rem;
  }
  .bcard-social a:hover {
    text-decoration: underline;
  }
  .bcard-contact {
    margin-top: 1rem;
    font-size: 0.85rem;
    color: #666;
    line-height: 1.8;
  }
  [data-theme='dark'] .bcard-contact {
    color: #aaa;
  }
  .bcard-contact a {
    color: var(--ifm-color-primary);
    text-decoration: none;
  }
  .bcard-contact a:hover {
    text-decoration: underline;
  }
  .bcard-lang-toggle {
    display: flex;
    gap: 0;
    margin-bottom: 1rem;
    border: 1px solid var(--ifm-color-primary);
    border-radius: 6px;
    overflow: hidden;
  }
  .bcard-lang-toggle button {
    padding: 0.3rem 1rem;
    border: none;
    background: transparent;
    color: var(--ifm-color-primary);
    cursor: pointer;
    font-size: 0.8rem;
    font-weight: 600;
  }
  .bcard-lang-toggle button.active {
    background: var(--ifm-color-primary);
    color: #fff;
  }
  .bcard-lang-cn { display: none; }
  .bcard-lang-en { display: block; }
  @media (max-width: 996px) {
    .navbar {
      display: none;
    }
  }
`;

/**
 * Herbert Yang's business card.
 *
 * Used as the root landing page so the simplest URL shows the mobile-friendly
 * card that is shared on WeChat. The card includes the family navigation near
 * Herbert Yang's name.
 */
export default function BusinessCard({newsletterSource = 'home'}) {
  return (
    <>
      <style>{CARD_CSS}</style>
      <div className="bcard">
        <LangToggle />

        <img src="/img/herbert_avatar.jpg" alt="Herbert Yang" className="bcard-avatar" />
        <div className="bcard-lang-en"><div className="bcard-name">Herbert Yang</div></div>
        <div className="bcard-lang-cn"><div className="bcard-name">杨昆</div></div>

        <div className="bcard-lang-en">
          <div className="bcard-title">Founder, <a href="https://inturious.com?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about">Inturious Labs</a></div>
          <div className="bcard-tagline">Writer, Developer, Investor in AI + Web3</div>

          <AboutFamilyNav lang="en" />

          <div className="bcard-prev">
            <div className="bcard-prev-label">Previously</div>
            GM of Asia, <a href="https://dfinity.org">DFINITY Foundation</a><br/>
            Head of Startup/VC, <a href="https://aws.amazon.com">AWS</a> Greater China<br/>
            <a href="https://www.gsb.stanford.edu/">Stanford University, Graduate School of Business</a>
          </div>

          <div className="bcard-projects">
            <div className="bcard-prev-label">Newsletters</div>
            <div>
              <span className="bcard-project-name">The Sunday Blender</span><br/>
              <a href="https://weekly.sundayblender.com?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about"><span className="bcard-project-desc">The best weekly news for curious kids</span></a>
            </div>
            <div>
              <span className="bcard-project-name">Digital Sovereignty Chronicle</span><br/>
              <a href="https://digitalsovereignty.herbertyang.xyz/?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about"><span className="bcard-project-desc">Practical insights on AI, web3, and data sovereignty</span></a>
            </div>
            <div>
              <span className="bcard-project-name">Remnants of Globalization</span><br/>
              <a href="https://remnants.herbertyang.xyz?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about"><span className="bcard-project-desc">Anthology of humans of globalization</span></a>
            </div>
            <div>
              <span className="bcard-project-name">Herbert Yang's Blog</span><br/>
              <a href="/blog"><span className="bcard-project-desc">Occasional notes on life, work, and everything in between</span></a>
            </div>
          </div>
        </div>

        <div className="bcard-lang-cn">
          <div className="bcard-title">创始人, <a href="https://inturious.com?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about">Inturious Labs</a></div>
          <div className="bcard-tagline">作者，开发者，投资人，AI + Web3</div>

          <AboutFamilyNav lang="cn" />

          <div className="bcard-prev">
            <div className="bcard-prev-label">此前</div>
            亚太区总经理, <a href="https://dfinity.org">DFINITY 基金会</a><br/>
            初创企业/风险投资生态事业部总经理, <a href="https://aws.amazon.com">亚马逊云服务</a><br/>
            <a href="https://www.gsb.stanford.edu/">斯坦福大学商学院</a>
          </div>

          <div className="bcard-projects">
            <div className="bcard-prev-label">自媒体</div>
            <div>
              <span className="bcard-project-name">The Sunday Blender</span><br/>
              <a href="https://weekly.sundayblender.com?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about"><span className="bcard-project-desc">青少年学习英文，了解时事的最佳新闻周刊</span></a>
            </div>
            <div>
              <span className="bcard-project-name">Digital Sovereignty Chronicle</span><br/>
              <a href="https://digitalsovereignty.herbertyang.xyz/?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about"><span className="bcard-project-desc">AI, Web3与数字主权的实践洞察和前沿分享</span></a>
            </div>
            <div>
              <span className="bcard-project-name">Remnants of Globalization</span><br/>
              <a href="https://remnants.herbertyang.xyz?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about"><span className="bcard-project-desc">全球化潮起潮落中的人物故事</span></a>
            </div>
            <div>
              <span className="bcard-project-name">Herbert Yang's Blog</span><br/>
              <a href="/blog"><span className="bcard-project-desc">关于生活、工作与一切的随笔</span></a>
            </div>
          </div>
        </div>

        <div className="bcard-social">
          <a href="https://x.com/herbertyang">X</a>
          <a href="https://github.com/zire">GitHub</a>
          <a href="https://www.linkedin.com/in/herbertyang/">LinkedIn</a>
          <a href="https://t.me/yangherbert">Telegram</a>
          <a href="https://herbertyang.xyz?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about">Blog</a>
        </div>

        <div className="bcard-contact">
          <a href="mailto:hello@herbertyang.xyz">hello@herbertyang.xyz</a><br/>
          <a href="https://inturious.com?utm_source=businesscard&utm_medium=social&utm_campaign=hyx_about">https://inturious.com</a>
        </div>

        <NewsletterSignup
          variant="compact"
          heading="Stay in touch with Herbert"
          description="Check out my latest adventures, projects, reflections, and ideas."
          source={newsletterSource}
        />
      </div>
    </>
  );
}
