const peopleSkills = document.querySelector('#people-skills');
const subjects = {
  11: ['Self-Awareness', 'Communication for Personal Success', 'Positive Attitude'],
  12: ['Creativity and Innovation', 'Communication for Academic Success', 'Confidence Development'],
  21: ['Leadership and Decision-Making', 'Communication for Business Success-I', 'Teamwork and Collaboration'],
  22: ['Diversity and Inclusion', 'Communication for Business Success-II', 'Emotional Intelligence and Negotiation', 'Self-Reflection Write-up'],
  31: ['Critical Thinking and Problem-Solving', 'Strategy Execution', 'Ethical and Moral Discipline', 'Adaptability and Resilience'],
  32: ['Organisational Skills Project', 'Self-Reflection Portfolio']
};
const progression = peopleSkills.querySelector('.dps-copy p:last-of-type').textContent;
const splitAt = progression.indexOf('For those unable');
const explanations = {
  viva: progression.slice(0, splitAt),
  exit: progression.slice(splitAt)
};

for (const step of peopleSkills.querySelectorAll('.step')) {
  const buttons = step.querySelectorAll('[data-view]');
  const lists = document.createElement('div');
  lists.className = 'semester-lists';
  lists.setAttribute('aria-live', 'polite');
  step.append(lists);

  for (const button of buttons) {
    const key = button.dataset.view;
    const list = document.createElement('ul');
    list.id = 'dps-subjects-' + key;
    list.setAttribute('aria-label', 'Year 0' + key[0] + ' · ' + button.textContent);
    for (const subject of subjects[key]) {
      const item = document.createElement('li');
      item.textContent = subject;
      list.append(item);
    }
    lists.append(list);
    button.setAttribute('aria-controls', list.id);
    button.onclick = () => {
      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      for (const semester of lists.children) {
        semester.hidden = semester !== list;
      }
    };
  }
  buttons[0].click();
}

const panel = peopleSkills.querySelector('#dps-info');
const branches = peopleSkills.querySelectorAll('.fork button');
panel.hidden = true;
for (const button of branches) {
  button.setAttribute('aria-controls', panel.id);
  button.setAttribute('aria-expanded', 'false');
  button.onclick = () => {
    const expand = button.getAttribute('aria-expanded') === 'false';
    for (const branch of branches) {
      branch.setAttribute('aria-expanded', String(expand && branch === button));
    }
    panel.hidden = !expand;
    panel.textContent = explanations[button.dataset.view];
  };
}

const stairs = peopleSkills.querySelector('.stairs');
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    stairs.classList.add('climbing');
    observer.disconnect();
  }
});
observer.observe(stairs);

const sheet = peopleSkills.querySelector('dialog');
const zoom = sheet.querySelector('.zoom');
peopleSkills.querySelector('.dps-open').onclick = () => sheet.showModal();
zoom.onclick = () => {
  const expanded = sheet.classList.toggle('expanded');
  zoom.setAttribute('aria-pressed', String(expanded));
  zoom.textContent = expanded ? 'Zoom out' : 'Zoom in';
};
