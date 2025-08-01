'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  ClockIcon, 
  DocumentTextIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

export default function StudentExams() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: string}>({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  
  const exam = {
    title: 'Human Anatomy - Midterm Exam',
    course: 'NURS 101',
    duration: '60 minutes',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'Which of the following is the largest organ in the human body?',
        options: [
          'A) Liver',
          'B) Skin',
          'C) Brain',
          'D) Heart'
        ],
        correctAnswer: 'B) Skin'
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'How many chambers does a human heart have?',
        options: [
          'A) 2',
          'B) 3',
          'C) 4',
          'D) 5'
        ],
        correctAnswer: 'C) 4'
      },
      {
        id: 3,
        type: 'multiple-choice',
        question: 'Which bone is commonly known as the collar bone?',
        options: [
          'A) Scapula',
          'B) Humerus',
          'C) Clavicle',
          'D) Sternum'
        ],
        correctAnswer: 'C) Clavicle'
      },
      {
        id: 4,
        type: 'short-answer',
        question: 'Explain the function of the respiratory system in 2-3 sentences.',
        correctAnswer: 'The respiratory system is responsible for gas exchange, bringing oxygen into the body and removing carbon dioxide. It includes the lungs, airways, and breathing muscles that work together to facilitate breathing and maintain proper blood oxygen levels.'
      },
      {
        id: 5,
        type: 'essay',
        question: 'Describe the structure and function of a neuron. Include the main parts and explain how signals are transmitted.',
        correctAnswer: 'A neuron consists of a cell body (soma), dendrites, and an axon. The cell body contains the nucleus and most organelles. Dendrites receive signals from other neurons, while the axon transmits signals away from the cell body. Signal transmission occurs through electrical impulses (action potentials) that travel down the axon and are transmitted to other neurons via synapses through chemical neurotransmitters.'
      }
    ]
  };

  const availableExams = [
    {
      id: 1,
      title: 'Human Anatomy - Midterm Exam',
      course: 'NURS 101',
      date: '2024-03-20',
      duration: '60 minutes',
      status: 'available',
      type: 'midterm'
    },
    {
      id: 2,
      title: 'Pharmacology Quiz 2',
      course: 'NURS 201',
      date: '2024-03-18',
      duration: '30 minutes',
      status: 'completed',
      score: '85%',
      type: 'quiz'
    },
    {
      id: 3,
      title: 'Clinical Practice Assessment',
      course: 'NURS 301',
      date: '2024-03-22',
      duration: '90 minutes',
      status: 'upcoming',
      type: 'assessment'
    },
    {
      id: 4,
      title: 'Medical Ethics Final',
      course: 'NURS 401',
      date: '2024-03-25',
      duration: '120 minutes',
      status: 'upcoming',
      type: 'final'
    }
  ];

  const [takingExam, setTakingExam] = useState(false);

  const handleAnswerChange = (questionId: number, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < exam.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitExam = () => {
    setShowResults(true);
    setTakingExam(false);
  };

  const startExam = () => {
    setTakingExam(true);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'upcoming':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (takingExam) {
    const question = exam.questions[currentQuestion];
    
    return (
      <div className="flex">
        <Sidebar 
          userType="student" 
          userName="Sarah Mwamba" 
          userEmail="s.mwamba@student.lhi.edu.zm" 
        />
        
        <div className="flex-1 p-8 bg-gray-50 min-h-screen">
          {/* Exam Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{exam.title}</h1>
                <p className="text-gray-600">{exam.course}</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-red-600">
                  <ClockIcon className="h-5 w-5 mr-2" />
                  <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
                </div>
                <div className="text-sm text-gray-500">
                  Question {currentQuestion + 1} of {exam.questions.length}
                </div>
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Question {currentQuestion + 1}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {question.question}
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-4">
              {question.type === 'multiple-choice' && question.options && (
                <>
                  {question.options.map((option, index) => (
                    <label key={index} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="ml-3 text-gray-700">{option}</span>
                    </label>
                  ))}
                </>
              )}

              {question.type === 'short-answer' && (
                <textarea
                  rows={4}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Type your answer here..."
                  value={answers[question.id] || ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                />
              )}

              {question.type === 'essay' && (
                <textarea
                  rows={8}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Type your essay answer here..."
                  value={answers[question.id] || ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                />
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <div className="flex space-x-4">
              {currentQuestion === exam.questions.length - 1 ? (
                <button
                  onClick={submitExam}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Submit Exam
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Next
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator */}
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Navigator</h3>
            <div className="grid grid-cols-5 gap-2">
              {exam.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`p-2 rounded-lg text-sm font-medium ${
                    index === currentQuestion
                      ? 'bg-purple-600 text-white'
                      : answers[exam.questions[index].id]
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar 
        userType="student" 
        userName="Sarah Mwamba" 
        userEmail="s.mwamba@student.lhi.edu.zm" 
      />
      
      <div className="flex-1 p-8 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Exams & Assessments</h1>
          <p className="text-gray-600">Manage your tests, quizzes, and examinations</p>
        </div>

        {/* Exam Security Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mr-2" />
            <h3 className="text-sm font-medium text-yellow-800">Exam Security Notice</h3>
          </div>
          <p className="text-sm text-yellow-700 mt-1">
            All online exams are monitored for academic integrity. Ensure you&apos;re in a quiet environment with stable internet connection.
          </p>
        </div>

        {/* Available Exams */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Available Exams</h2>
          
          <div className="grid gap-6">
            {availableExams.map((examItem) => (
              <div key={examItem.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <DocumentTextIcon className="h-5 w-5 text-gray-400" />
                      <h3 className="text-lg font-semibold text-gray-900">{examItem.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(examItem.status)}`}>
                        {examItem.status}
                      </span>
                    </div>
                    
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Course: {examItem.course}</p>
                      <p>Date: {examItem.date}</p>
                      <p>Duration: {examItem.duration}</p>
                      {examItem.score && (
                        <p className="font-semibold text-green-600">Score: {examItem.score}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="ml-6">
                    {examItem.status === 'available' && (
                      <button
                        onClick={startExam}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        Start Exam
                      </button>
                    )}
                    {examItem.status === 'completed' && (
                      <div className="flex items-center text-green-600">
                        <CheckCircleIcon className="h-5 w-5 mr-1" />
                        <span className="text-sm font-medium">Completed</span>
                      </div>
                    )}
                    {examItem.status === 'upcoming' && (
                      <button
                        disabled
                        className="px-4 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
                      >
                        Not Available
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Exam Instructions */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Exam Instructions</h2>
          <div className="prose text-gray-600">
            <ul className="space-y-2">
              <li>• Ensure you have a stable internet connection before starting any exam</li>
              <li>• Read all questions carefully before answering</li>
              <li>• You can navigate between questions using the question navigator</li>
              <li>• Your progress is automatically saved</li>
              <li>• Submit your exam before the time limit expires</li>
              <li>• Academic dishonesty will result in automatic failure</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
