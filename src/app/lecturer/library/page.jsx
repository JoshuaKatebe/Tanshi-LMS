'use client';

import Image from 'next/image';
import Sidebar from '@/components/Sidebar';
import { 
  BookOpenIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function Library() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const books = [
    {
      title: 'Evidence Based Medicine',
      author: 'Shah Ebrahim',
      image: '/Evidence-based_medicine.jpg',
      description: 'An introduction to evidence-based medicine and its significance in clinical practice.',
      category: 'clinical',
      rating: 4.8,
      pages: 320
    },
    {
      title: 'Grey\'s Anatomy for Students',
      author: 'Richard L. Drake',
      image: '/Greys Anatomy for students.jpg',
      description: 'A foundational text that has helped countless health professionals understand anatomy.',
      category: 'anatomy',
      rating: 4.9,
      pages: 1150
    },
    {
      title: 'Human Physiology',
      author: 'Stuart Ira Fox',
      image: '/Human_physiology.jpg',
      description: 'Comprehensive coverage of how the human body works and adapts in different environments.',
      category: 'physiology',
      rating: 4.7,
      pages: 890
    },
    {
      title: 'Pathologic Basis of Disease',
      author: 'Vinay Kumar',
      image: '/PathologicBasisofDisease.jpg',
      description: 'Standard textbook covering the mechanisms and clinical manifestations of disease.',
      category: 'pathology',
      rating: 4.6,
      pages: 1342
    },
    {
      title: 'Basic and Clinical Pharmacology',
      author: 'Bertram G. Katzung',
      image: '/basic_and_clinical_pharmacology.jpg',
      description: 'Details drug actions and interactions on the human body for clinical healthcare.',
      category: 'pharmacology',
      rating: 4.5,
      pages: 1200
    },
    {
      title: 'Basic Pathology',
      author: 'Vinay Kumar',
      image: '/basic_pathology.jpg',
      description: 'Simplified edition focusing on the basic elements of pathology.',
      category: 'pathology',
      rating: 4.4,
      pages: 910
    },
    {
      title: 'Medical Microbiology',
      author: 'Patrick R. Murray',
      image: '/medical_microbiology.jpg',
      description: 'Explores the role of microbes in human life, covering microbiology basics.',
      category: 'microbiology',
      rating: 4.3,
      pages: 880
    },
    {
      title: 'Step-up to Medicine',
      author: 'Steven S. Agabegi',
      image: '/step-up_to_medicine.jpg',
      description: 'Offers high-yield coverage of essential medical concepts and clinical skills.',
      category: 'clinical',
      rating: 4.7,
      pages: 650
    }
  ];

  const categories = [
    { value: 'all', label: 'All Books' },
    { value: 'anatomy', label: 'Anatomy' },
    { value: 'physiology', label: 'Physiology' },
    { value: 'pathology', label: 'Pathology' },
    { value: 'pharmacology', label: 'Pharmacology' },
    { value: 'microbiology', label: 'Microbiology' },
    { value: 'clinical', label: 'Clinical Medicine' }
  ];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="flex items-center gap-1">
        {[...Array(fullStars)].map((_, i) => (
          <StarIcon key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalfStar && <StarIcon className="h-4 w-4 fill-yellow-400 text-yellow-400 opacity-50" />}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
              userType="lecturer"
              userName="Dr. Sarah Chanda"
              userEmail="s.chanda@lhi.edu.zm"
            />
      
      <div className="flex-1 p-6 lg:p-8">
        {/* Header Section */}
        <div className="mb-8 bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 p-2 rounded-lg mr-4">
              <BookOpenIcon className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Digital Library</h1>
              <p className="text-gray-600 mt-1">
                Access your collection of medical textbooks and resources
              </p>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} available</span>
            <span>Last updated: Today</span>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-6 bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search books by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            
            {/* Category Filter */}
            <div className="relative">
              <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white min-w-[180px]"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                  {book.pages} pages
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {book.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3 font-medium">
                  by {book.author}
                </p>
                
                <div className="mb-3">
                  {renderStars(book.rating)}
                </div>
                
                <p className="text-sm text-gray-500 line-clamp-3 mb-4">
                  {book.description}
                </p>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                    Read Online
                  </button>
                  <button className="px-3 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <BookOpenIcon className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results State */}
        {filteredBooks.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <BookOpenIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No books found</h3>
            <p className="text-gray-500">
              Try adjusting your search terms or filter selection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}