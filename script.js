const courses = [
  {
    title: 'JavaScript Essentials',
    desc: 'Learn the basics of JavaScript, the language of the web.',
    level: 'Beginner',
    lessons: 12
  },
  {
    title: 'Advanced CSS Techniques',
    desc: 'Master Flexbox, Grid, and modern CSS for responsive design.',
    level: 'Intermediate',
    lessons: 18
  },
  {
    title: 'React Fundamentals',
    desc: 'Build interactive UIs with React and component-based architecture.',
    level: 'Intermediate',
    lessons: 15
  },
  {
    title: 'Node.js & Express',
    desc: 'Create backend APIs and web servers using Node.js and Express.',
    level: 'Advanced',
    lessons: 20
  },
  {
    title: 'UI/UX Design Principles',
    desc: 'Understand the essentials of user interface and experience design.',
    level: 'Beginner',
    lessons: 10
  }
];

function renderCourses(list) {
  const container = document.getElementById('courses');
  container.innerHTML = '';
  list.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="course-title">${course.title}</div>
      <div class="course-desc">${course.desc}</div>
      <div class="course-meta">
        <span>${course.level}</span>
        <span>${course.lessons} lessons</span>
      </div>
    `;
    container.appendChild(card);
  });
}

renderCourses(courses);

document.getElementById('search').addEventListener('input', function(e) {
  const val = e.target.value.toLowerCase();
  const filtered = courses.filter(course =>
    course.title.toLowerCase().includes(val) ||
    course.desc.toLowerCase().includes(val)
  );
  renderCourses(filtered);
});

