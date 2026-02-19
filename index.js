const express = require('express');
const app = express();
const path = require('path');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// In-memory data store for tasks
let tasks = [
    { id: '1', text: 'Learn Node.js', completed: false },
    { id: '2', text: 'Build a Todo App', completed: true },
    { id: '3', text: 'Practice Express', completed: false }
];

// Routes
app.get('/', (req, res) => {
    const filter = req.query.filter || 'all';
    let filteredTasks = tasks;

    if (filter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }

    res.render('index', {
        tasks: filteredTasks,
        currentFilter: filter,
        counts: {
            all: tasks.length,
            pending: tasks.filter(t => !t.completed).length,
            completed: tasks.filter(t => t.completed).length
        }
    });
});

app.post('/add', (req, res) => {
    const taskText = req.body.task;
    if (taskText) {
        const newTask = {
            id: Date.now().toString(), // Using string ID
            text: taskText,
            completed: false
        };
        tasks.push(newTask);
        console.log('Added task:', newTask);
    }
    res.redirect('/');
});

app.post('/toggle/:id', (req, res) => {
    const id = req.params.id;
    console.log('Toggling task ID:', id);
    const task = tasks.find(t => t.id.toString() === id.toString());
    if (task) {
        task.completed = !task.completed;
        console.log('Task updated:', task);
    }
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    const id = req.params.id;
    console.log('Deleting task ID:', id);
    tasks = tasks.filter(t => t.id.toString() !== id.toString());
    res.redirect('/');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
