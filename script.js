const denominations = [
  {
    name: 'Catholicism',
    sizeRank: 1,
    summary:
      'Affirms apostolic succession, seven sacraments, Sacred Scripture and Sacred Tradition, and communion with the Bishop of Rome.',
  },
  {
    name: 'Baptist',
    sizeRank: 2,
    summary:
      'Highlights believer’s baptism, congregational governance, personal conversion, and the authority of Scripture.',
  },
  {
    name: 'Anglicanism',
    sizeRank: 3,
    summary:
      'Combines catholic and reformation streams, valuing Scripture, tradition, and reason with a wide range of worship styles and theology.',
  },
  {
    name: 'Eastern Orthodoxy',
    sizeRank: 4,
    summary:
      'Emphasizes Holy Tradition, conciliar leadership among bishops, sacramental life, and theosis as union with God.',
  },
  {
    name: 'Lutheranism',
    sizeRank: 5,
    summary:
      'Stresses justification by grace through faith, authority of Scripture, and sacramental worship focused on Word and Sacrament.',
  },
  {
    name: 'Methodism',
    sizeRank: 6,
    summary:
      'Focuses on grace, holiness, discipleship, and practical Christian living with roots in the Wesleyan revival.',
  },
  {
    name: 'Presbyterianism',
    sizeRank: 7,
    summary: 'Rooted in Reformed theology, emphasizing God’s sovereignty, covenant theology, and governance by elders.',
  },
  {
    name: 'Oriental Orthodoxy',
    sizeRank: 8,
    summary:
      'Accepts the first three ecumenical councils, upholds miaphysite Christology, and centers worship in ancient liturgical traditions.',
  },
  {
    name: 'SSPX',
    sizeRank: 9,
    summary:
      'Maintains traditional Catholic liturgy and doctrine, especially the Tridentine Mass, while emphasizing continuity with historic teachings.',
  },
  {
    name: 'Sedevacantism',
    sizeRank: 10,
    summary:
      'Holds that recent claimants to the papacy are invalid and that the Holy See is presently vacant while preserving pre-conciliar Catholic doctrine.',
  },
];

const denominationArguments = [
  {
    title: 'Historical continuity argument',
    getContent: (denom) =>
      `${denom} argues for credibility through continuity with earlier Christian teaching, claiming its present doctrine and practice preserve the apostolic faith across history.`,
  },
  {
    title: 'Scriptural argument',
    getContent: (denom) =>
      `${denom} argues from Scripture by highlighting passages interpreted as supporting its theology, church structure, and spiritual priorities over competing readings.`,
  },
  {
    title: 'Theological coherence argument',
    getContent: (denom) =>
      `${denom} presents a coherent framework where beliefs about God, salvation, authority, and worship fit together without contradiction and answer key doctrinal questions.`,
  },
  {
    title: 'Spiritual fruit argument',
    getContent: (denom) =>
      `${denom} points to transformed lives, discipleship, charitable work, and durable communities as practical evidence that its teachings produce faithful Christian fruit.`,
  },
  {
    title: 'Worship and practice argument',
    getContent: (denom) =>
      `${denom} defends its liturgy, prayer life, sacraments or ordinances, and pastoral disciplines as the most biblically faithful and spiritually formative way to live Christian faith.`,
  },
];

const homeView = document.getElementById('home-view');
const detailView = document.getElementById('detail-view');
const childInfoView = document.getElementById('child-info-view');
const detailTitle = document.getElementById('detail-title');
const childGrid = document.getElementById('child-grid');
const backButton = document.getElementById('back-button');
const backToDetailButton = document.getElementById('back-to-detail-button');
const childInfoTitle = document.getElementById('child-info-title');
const childInfoBox = document.getElementById('child-info-box');

let activeDenomination = null;

function createBox(label, onClick) {
  const button = document.createElement('button');
  button.className = 'box';
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
}

function createSummaryBox(summary) {
  const article = document.createElement('article');
  article.className = 'summary-box';
  article.innerHTML = `
    <h3>Summary of beliefs</h3>
    <p>${summary}</p>
  `;
  return article;
}

function setActiveView(view) {
  homeView.classList.remove('active');
  detailView.classList.remove('active');
  childInfoView.classList.remove('active');
  view.classList.add('active');
}

function showHomeView() {
  setActiveView(homeView);
  childGrid.replaceChildren();
  childInfoBox.replaceChildren();
}

function showChildInfoView(topic) {
  if (!activeDenomination) {
    return;
  }

  setActiveView(childInfoView);
  childInfoTitle.textContent = `${activeDenomination.name}: argumentation`;
  childInfoBox.innerHTML = `
    <h3>${topic.title}</h3>
    <p>${topic.getContent(activeDenomination.name)}</p>
  `;
}

function showDetailView(denomination) {
  activeDenomination = denomination;
  setActiveView(detailView);
  detailTitle.textContent = `${denomination.name} arguments`;

  childGrid.replaceChildren(
    createSummaryBox(denomination.summary),
    ...denominationArguments.map((topic) => createBox(topic.title, () => showChildInfoView(topic)))
  );
}

[...denominations]
  .sort((a, b) => a.sizeRank - b.sizeRank)
  .forEach((denomination) => {
    homeView.appendChild(createBox(denomination.name, () => showDetailView(denomination)));
  });

backButton.addEventListener('click', showHomeView);
backToDetailButton.addEventListener('click', () => {
  if (activeDenomination) {
    showDetailView(activeDenomination);
  }
});

