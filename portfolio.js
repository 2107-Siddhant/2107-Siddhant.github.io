const projects = [
  {
    name: 'ADJODO', type: 'Ad technology', color: '#a493ff', url: 'adjodo.com',
    repo: 'adjodo-fraud-detection-case-study',
    summary: 'I built the APIs, a rule-based engine that explains why a conversion looks suspicious, and a bilingual support assistant.',
    stack: 'Python, Django REST Framework, PostgreSQL, Docker, Nginx, Gunicorn',
    details: [
      'I built APIs and database models for authentication, campaigns, event tracking and conversions across CPI, CPC and CPA campaigns.',
      'A configurable rule engine scores IP and device activity, duplicate events, conversion timing and network risk. Reviewers can inspect the assessment history alongside campaign and publisher analytics.',
      'The assistant normalizes typos, retrieves relevant answers and reuses verified responses. Access checks protect account data, and unanswered questions go to a person.'
    ],
    icon: 'M32 4 55 13V30Q55 49 32 60Q9 49 9 30V13ZM20 31l8 8 16-17'
  },
  {
    name: 'Best Branded Residences', type: 'Semantic ranking', color: '#6dd8fa', url: 'www.bestbrandedresidences.com',
    repo: 'branded-residences-ranking-case-study',
    summary: 'I built a system that ranks properties by the meaning of visitor reviews and a support bot that answers questions.',
    stack: 'Semantic search, NLP',
    details: ['I built a ranking system that interprets the meaning of reviews to rank branded residences. I also developed a support bot to answer visitor questions on the platform.'],
    icon: 'M4 57H60M10 57V22L32 6V57M32 20 54 29V57M19 28V31M19 40V43M42 33V36M42 44V47'
  },
  {
    name: 'AI Property Search', type: 'Recommendations', color: '#ffa977',
    repo: 'property-search-rag-case-study',
    summary: 'A real estate assistant that finds listings by location, budget and lifestyle.',
    stack: 'Python, LangChain, RAG, Vector databases, OpenAI API',
    details: ['I generated embeddings for listings and stored them in a vector database. Semantic similarity search retrieves properties matching a buyer’s natural-language request.', 'I connected retrieval to LangChain and the OpenAI API so the assistant can ground its recommendations and answers in the retrieved listings.'],
    icon: 'M47 27A20 20 0 1 1 7 27A20 20 0 1 1 47 27M42 42 58 58M16 27 27 17 38 27M20 25V36H34V25'
  },
  {
    name: 'GPT Assistant Integration', type: 'AI automation', color: '#e590f7',
    repo: 'gpt-crm-automation-case-study',
    summary: 'An automated workflow connecting image analysis, WordPress and Jobber CRM.',
    stack: 'Make.com, OpenAI Assistants API, WordPress, Jobber CRM',
    details: ['I connected Make.com with the OpenAI Assistants API and CRM systems. I designed prompts and integrated an image analysis pipeline to automate processing.'],
    icon: 'M6 6H24V24H6ZM40 40H58V58H40ZM24 15H49V32M40 49H15V32M42 25L49 32 56 25M8 39 15 32 22 39'
  },
  {
    name: 'Transaction Fraud Detection', type: 'Classification', color: '#63e6c4',
    repo: 'transaction-fraud-detection-case-study',
    summary: '90%+ precision on a dataset of over 100,000 transactions.',
    stack: 'Python, Random Forest, XGBoost, SMOTE',
    details: ['I engineered transaction features and used SMOTE to address class imbalance. I trained Random Forest and XGBoost classifiers to flag likely fraud, achieving over 90% precision.'],
    icon: 'M5 14H59V50H5ZM5 24H59M12 39H24M44 30V38M44 44V45'
  },
  {
    name: 'Customer Churn Prediction', type: 'Retention analytics', color: '#859dff',
    repo: 'customer-churn-prediction-case-study',
    summary: 'Churn models with approximately 85% accuracy and insights into customer retention.',
    stack: 'Python, SQL, Scikit-learn',
    details: ['I explored customer data, identified segments and built predictive models to estimate churn. I used the analysis to identify factors associated with retention and inform retention strategy.'],
    icon: 'M6 7V56H59M14 40 28 25 37 34 56 12M41 12H56V27'
  }
]

const skills = {
  'Generative AI': 'RAG, LangChain, Vector databases, Semantic search, Prompt engineering, OpenAI API, OpenAI Assistants API',
  'Machine learning': 'Predictive modeling, Classification, Regression, Random Forest, XGBoost, Feature engineering, Hyperparameter tuning, SMOTE, Fraud detection',
  'NLP & deep learning': 'Natural language processing, Intent classification, Neural networks, TensorFlow, Keras',
  'Backend & APIs': 'Python, SQL, Django, Django REST Framework, FastAPI, REST APIs, PostgreSQL, MySQL',
  'Data & analytics': 'EDA, Statistical analysis, Data cleaning, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, SciPy, Power BI, Excel',
  'Tools & deployment': 'Git, GitHub, Docker, Docker Compose, Nginx, Gunicorn, Jupyter Notebook, Make.com'
}
const tags = list => '<div class="tags">' + list.split(', ').map(item => '<span>' + item + '</span>').join('') + '</div>'
const dialog = document.querySelector('dialog')
const arrow = '<svg><use href="#arrow"/></svg>'
projects.forEach((project, index) => {
  const {name, type, color, url, summary, stack, details, icon} = project
  const card = document.createElement('div')
  card.className = 'card'
  card.style.setProperty('--tone', color)
  const study = `<a class="study" href="https://github.com/2107-Siddhant/${project.repo}" target="_blank" rel="noopener" aria-label="Read the ${name} case study on GitHub">GitHub case study ${arrow}</a>`
  const live = url ? `<a href="https://${url}/" target="_blank" rel="noopener" aria-label="Visit ${name} in a new tab">Live site ${arrow}</a>` : ''
  card.innerHTML = `<span class="cover"><svg viewBox="0 0 64 64"><path d="${icon}"/></svg></span>
    <span class="label">${type}</span><h3 class="name">${name}</h3><span class="summary">${summary}</span>
    <div class="project-links"><button aria-haspopup="dialog" aria-label="View ${name} details">View details →</button>${live}${study}</div>`
  card.querySelector('button').onclick = () => {
    document.querySelector('#detail').innerHTML = `
      <div class="eyebrow">${index < 4 ? 'Ziion Technology' : 'Machine learning'}</div>
      <h3 id="detail-title">${name}</h3><p>${summary}</p>${tags(stack)}
      ${details.map(line => '<p>' + line + '</p>').join('')}
      ${study}
      ${url ? `<a class="btn primary" href="https://${url}/" target="_blank" rel="noopener">Visit ${name} ${arrow}</a>` : ''}`
    dialog.showModal()
    dialog.scrollTop = 0
  }
  document.querySelector('#cards').append(card)
})
dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}
document.querySelector('#stack').innerHTML = Object.entries(skills).map(([title, items]) =>
  `<article><h3>${title}</h3>${tags(items)}</article>`).join('')

const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function setMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? '×' : '☰'
}
menu.onclick = () => setMenu(!nav.classList.contains('open'))
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false) })
const links = [...nav.querySelectorAll('a')]
const sections = [...document.querySelectorAll('section')]
function highlight() {
  const id = sections.filter(section => section.getBoundingClientRect().top <= 140).pop()?.id || 'home'
  links.forEach(link => link.classList.toggle('active', link.hash === '#' + id))
}
highlight()
window.addEventListener('scroll', highlight, {passive:true})
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('visible')
    reveal.unobserve(entry.target)
  }
})
document.querySelectorAll('article,.card,.bio').forEach(el => reveal.observe(el))
