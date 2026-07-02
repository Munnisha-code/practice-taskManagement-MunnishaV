import { useState } from 'react'
import TaskList from './components/TaskList';
import TaskDetail from './components/TaskDetail';
import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css'

const tasks = [
    {
      id: 1,
      title: "Study React",
      description: "Complete React Router lesson."
    },
    {
      id: 2,
      title: "Practice Coding",
      description: "Build a Task Management App."
    },
    {
      id: 3,
      title: "Push to GitHub",
      description: "Commit and push your project."
    }
  ];

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route
      path="/"
      element={<TaskList mockData={tasks} />}
    />

    <Route
      path="/task/:id"
      element={<TaskDetail mockData={tasks} />}
    />
       
    </Routes>
    </BrowserRouter>
  );
}
  

export default App;
