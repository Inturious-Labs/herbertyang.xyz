import React from 'react';
import styles from './styles.module.css';

const FAMILY_TREE = {
  href: '/docs/about/family-tree/',
  en: 'Yang & Chen Family Tree',
  cn: '杨氏和陈氏家谱',
};

const YANG_FAMILY = [
  {href: '/docs/about/yang-shou-shan/', en: 'Yang Shoushan', cn: '杨寿山'},
  {href: '/docs/about/yang-ming-zhong/', en: 'Yang Mingzhong', cn: '杨明忠'},
];

const CHEN_FAMILY = [
  {href: '/docs/about/chen-huan-zhang/', en: 'Chen Huanzhang', cn: '陈焕章'},
  {href: '/docs/about/chen-shu-san/', en: 'Chen Shusan', cn: '陈树三'},
  {href: '/docs/about/chen-hong-wei/', en: 'Chen Hongwei', cn: '陈宏薇'},
];

/**
 * Compact family navigation rendered inside the About business card.
 *
 * The component is mounted in both the EN and CN card blocks so the menu
 * follows the active language toggle. Links point to the existing About docs;
 * URLs are deliberately unchanged.
 */
export default function AboutFamilyNav({lang = 'en'}) {
  const isCn = lang === 'cn';

  const renderMember = (member) => (
    <a className={styles.memberLink} href={member.href} key={member.href}>
      {isCn ? member.cn : `${member.en} ${member.cn}`}
    </a>
  );

  return (
    <div className={styles.familyNav}>
      <div className={styles.label}>{isCn ? '家谱' : 'Family'}</div>
      <a className={styles.treeLink} href={FAMILY_TREE.href}>
        {isCn ? FAMILY_TREE.cn : FAMILY_TREE.en}
      </a>

      <div className={styles.groups}>
        <div className={styles.group}>
          <span className={styles.groupLabel}>{isCn ? '杨氏' : 'Yang family'}</span>
          {YANG_FAMILY.map(renderMember)}
        </div>
        <div className={styles.group}>
          <span className={styles.groupLabel}>{isCn ? '陈氏' : 'Chen family'}</span>
          {CHEN_FAMILY.map(renderMember)}
        </div>
      </div>
    </div>
  );
}
