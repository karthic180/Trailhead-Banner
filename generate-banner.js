const puppeteer = require('puppeteer');
const fs = require('fs');

const PROFILE_URL = 'https://www.salesforce.com/trailblazer/karthic2';

async function getTrailheadStats() {
  return {
    profileUrl: PROFILE_URL,
    badges: '843',
    points: '319,625',
    trails: '132',
    superbadges: '41',
    certifications: '5',
    rankImage:
      'https://res.cloudinary.com/trailhead/image/upload/public-trailhead/assets/images/ranks/all-star-ranger.png',
    // Direct image URLs (rendered as <img>)
    certImages: [
      'https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAGlB&oid=00DF0000000gZsu&lastMod=17467806380000'
    ],
    // Certificate page URLs (rendered as clean badge cards since they aren't direct image files)
    certCards: [
      {
        title: 'Business Analyst',
        code: 'BA-201',
        url: 'https://trailheadacademy.salesforce.com/certificate/exam-business-analyst---BA-201'
      },
      {
        title: 'Agentforce Specialist',
        code: 'AI-201',
        url: 'https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201'
      }
    ]
  };
}

function buildHtml(stats) {
  const imageBadgesHtml = (stats.certImages || [])
    .filter((url) => /^https?:\/\//i.test(url))
    .map(
      (url) =>
        `<img class="cert-badge" src="${url}" alt="Salesforce Certification" onerror="this.style.display='none'" />`
    )
    .join('');

  const certCardsHtml = (stats.certCards || [])
    .map(
      (cert) => `
        <div class="cert-card">
          <div class="cert-cloud">CERTIFIED</div>
          <div class="cert-title">${cert.title}</div>
          <div class="cert-code">${cert.code}</div>
        </div>
      `
    )
    .join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; }
        body {
          width: 1584px;
          height: 396px;
          overflow: hidden;
          background: linear-gradient(180deg, #e6f5fb 0%, #f4fbfe 65%, #4a7c2c 65%, #2f5719 100%);
        }
        .header {
          height: 86px;
          background: linear-gradient(90deg, #1b365d 0%, #2a4d75 100%);
          border-bottom: 3px solid #f59e0b;
          display: flex;
          align-items: center;
          justify-content: space-around;
          padding: 0 40px 0 110px;
          color: #ffffff;
        }
        .rank-icon {
          position: absolute;
          top: 10px;
          left: 24px;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 3px solid #f59e0b;
          background: #fff;
          object-fit: contain;
        }
        .stat { text-align: center; }
        .stat-value { font-size: 30px; font-weight: 700; line-height: 1.1; }
        .stat-label { font-size: 12px; letter-spacing: 1.5px; color: #cbd5e1; margin-top: 4px; text-transform: uppercase; }
        .divider { width: 1px; height: 40px; background: rgba(255,255,255,0.25); }
        .canvas {
          height: 310px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-right: 42px;
          gap: 16px;
        }
        .cert-badge {
          height: 180px;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 6px 10px rgba(0,0,0,0.2));
        }
        .cert-card {
          width: 165px;
          height: 180px;
          border-radius: 16px;
          background: linear-gradient(160deg, #162a6d 0%, #2447a6 70%, #0ea5e9 100%);
          border: 2px solid rgba(255,255,255,0.45);
          box-shadow: 0 8px 16px rgba(0,0,0,0.22);
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 14px;
        }
        .cert-cloud {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.6px;
          color: #bae6fd;
          margin-bottom: 10px;
        }
        .cert-title {
          font-size: 17px;
          font-weight: 700;
          line-height: 1.2;
        }
        .cert-code {
          margin-top: 10px;
          font-size: 12px;
          padding: 3px 9px;
          border-radius: 999px;
          background: rgba(255,255,255,0.18);
        }
        .rank-badge {
          height: 165px;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 6px 10px rgba(0,0,0,0.2));
        }
      </style>
    </head>
    <body>
      <img class="rank-icon" src="${stats.rankImage}" alt="All Star Ranger" onerror="this.style.display='none'" />
      <div class="header">
        <div class="stat"><div class="stat-value">${stats.badges}</div><div class="stat-label">Badges</div></div>
        <div class="divider"></div>
        <div class="stat"><div class="stat-value">${stats.points}</div><div class="stat-label">Points</div></div>
        <div class="divider"></div>
        <div class="stat"><div class="stat-value">${stats.trails}</div><div class="stat-label">Trails</div></div>
        <div class="divider"></div>
        <div class="stat"><div class="stat-value">${stats.superbadges}</div><div class="stat-label">Superbadges</div></div>
        <div class="divider"></div>
        <div class="stat"><div class="stat-value">${stats.certifications}</div><div class="stat-label">Certifications</div></div>
      </div>
      <div class="canvas">
        ${certCardsHtml}
        ${imageBadgesHtml}
        <img class="rank-badge" src="${stats.rankImage}" alt="All Star Ranger" onerror="this.style.display='none'" />
      </div>
    </body>
    </html>
  `;
}

(async () => {
  const stats = await getTrailheadStats();
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  await page.setViewport({ width: 1584, height: 396, deviceScaleFactor: 2 });
  await page.setContent(buildHtml(stats), { waitUntil: 'networkidle0' });

  fs.mkdirSync('output', { recursive: true });
  await page.screenshot({ path: 'output/linkedin-banner.png', type: 'png' });

  await browser.close();
  console.log(`Banner generated for ${stats.profileUrl} at output/linkedin-banner.png`);
})();