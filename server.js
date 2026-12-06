const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let courses = [
  {
    id: 1,
    title: 'Cloud Infrastructure Fundamentals',
    instructor: 'Alex Rivera',
    duration: '45 mins',
    lessons: ['VPC & Networking Basics', 'Compute & Auto Scaling', 'IAM Security Best Practices'],
    completed: false
  },
  {
    id: 2,
    title: 'Containers & Docker Mastery',
    instructor: 'Samira Chen',
    duration: '60 mins',
    lessons: ['Writing Optimized Dockerfiles', 'Multi-Stage Builds', 'Container Networking & Volumes'],
    completed: false
  },
  {
    id: 3,
    title: 'Kubernetes Deployment Patterns',
    instructor: 'Jordan Taylor',
    duration: '90 mins',
    lessons: ['Pods, Services & Ingress', 'ConfigMaps & Secrets', 'Rolling Updates & Health Probes'],
    completed: false
  }
];

app.get('/api/courses', (req, res) => {
  res.json(courses);
});

app.post('/api/courses', (req, res) => {
  const { title, instructor, duration, lessons } = req.body;
  if (!title || !instructor) {
    return res.status(400).json({ error: 'Title and instructor are required.' });
  }
  const newCourse = {
    id: Date.now(),
    title,
    instructor,
    duration: duration || '30 mins',
    lessons: lessons && lessons.length ? lessons : ['Introduction & Overview'],
    completed: false
  };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

app.patch('/api/courses/:id/toggle', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id, 10));
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }
  course.completed = !course.completed;
  res.json(course);
});

app.listen(PORT, () => {
  console.log(`LMS Server running on http://localhost:${PORT}`);
});