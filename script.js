document.addEventListener('DOMContentLoaded', () => {

  const toggleBtn = document.getElementById('toggleBtn');
  const portfolioContent = document.getElementById('portfolioContent');
  const themeToggle = document.getElementById('themeToggle');

  let portfolioData = null;
  let isVisible = false;

  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', prefersDark);
    }
  }

  const savedTheme = localStorage.getItem('theme') || 'system';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });

  fetch('portfolio.json')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to load portfolio.json');
      }
      return response.json();
    })
    .then(data => {
      portfolioData = data;
      renderHeader(data.personalInformation);
    })
    .catch(error => {
      console.error('Error fetching portfolio data:', error);
      document.getElementById('fullName').textContent = 'unable to load data';
    });

  function renderHeader(personalInfo) {
    document.getElementById('fullName').textContent = personalInfo.fullName;
    document.getElementById('course').textContent = personalInfo.course;
  }

  function renderPortfolio(data) {
    document.getElementById('aboutMe').textContent = data.personalInformation.aboutMe;

    const skillsList = document.getElementById('skillsList');
    skillsList.innerHTML = '';
    data.skills.forEach(skill => {
      const li = document.createElement('li');
      li.textContent = skill;
      skillsList.appendChild(li);
    });

    const edu = data.educationalBackground;
    document.getElementById('educationDetails').innerHTML = `
      <p><strong>School</strong>${edu.schoolName}</p>
      <p><strong>Degree</strong>${edu.degree}</p>
      <p><strong>Year</strong>${edu.year}</p>
    `;

    const projectsList = document.getElementById('projectsList');
    projectsList.innerHTML = '';
    data.projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';

      const techSpans = project.technologies
        .map(tech => `<span>${tech}</span>`)
        .join('');

      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech">${techSpans}</div>
      `;
      projectsList.appendChild(card);
    });

    const contact = data.contactInformation;
    document.getElementById('contactDetails').innerHTML = `
      <p><strong>Email</strong><a href="mailto:${contact.email}">${contact.email}</a></p>
      <p><strong>Phone</strong>${contact.phone}</p>
      <p><strong>Link</strong><a href="${contact.portfolio}" target="_blank">${contact.portfolio}</a></p>
    `;

    const sections = portfolioContent.querySelectorAll('section');
    sections.forEach((section, i) => {
      section.style.setProperty('--delay', `${0.05 + i * 0.07}s`);
      section.style.animation = 'none';
      void section.offsetWidth;
      section.style.animation = '';
    });
  }

  toggleBtn.addEventListener('click', () => {
    if (!portfolioData) return;

    isVisible = !isVisible;

    if (isVisible) {
      renderPortfolio(portfolioData);
      portfolioContent.classList.remove('hidden');
      toggleBtn.textContent = 'hide portfolio';
    } else {
      portfolioContent.classList.add('hidden');
      toggleBtn.textContent = 'show portfolio';
    }
  });

});
