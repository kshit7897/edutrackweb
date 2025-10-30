
import React, { useState, useRef } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { DUMMY_STUDENT } from '../data/studentData';
import type { Student } from '../types';
import Modal from '../components/Modal';
import { Edit, Upload } from 'lucide-react';

const Profile: React.FC = () => {
  const [student, setStudent] = useLocalStorage<Student>('studentProfile', DUMMY_STUDENT);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Student>(student);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStudent(formData);
    setIsModalOpen(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if(event.target && typeof event.target.result === 'string') {
          setStudent(prev => ({...prev, avatar: event.target!.result as string}));
          setFormData(prev => ({...prev, avatar: event.target!.result as string}));
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Profile</h1>
        <p className="text-slate-400">Manage your personal information.</p>
      </div>
      
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <img src={student.avatar} alt="Profile Avatar" className="h-32 w-32 rounded-full ring-4 ring-slate-700" />
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleAvatarChange}
            className="hidden"
            accept="image/*"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-1 right-1 bg-cyan-500 p-2 rounded-full text-white hover:bg-cyan-600 transition-colors"
          >
            <Upload size={16} />
          </button>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">{student.name}</h2>
          <p className="text-cyan-400">{student.email}</p>
          <p className="text-slate-400 mt-2">{student.course} - Year {student.year}</p>
        </div>
        <button 
          onClick={() => { setFormData(student); setIsModalOpen(true); }}
          className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-2 px-4 rounded-lg flex items-center transition-colors"
        >
          <Edit size={16} className="mr-2" />
          Edit Info
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Edit Profile">
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-400">Full Name</label>
            <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-400">Email Address</label>
            <input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="course" className="block text-sm font-medium text-slate-400">Course</label>
            <input type="text" name="course" id="course" value={formData.course} onChange={handleInputChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" />
          </div>
           <div>
            <label htmlFor="year" className="block text-sm font-medium text-slate-400">Year</label>
            <input type="number" name="year" id="year" value={formData.year} onChange={handleInputChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm" />
          </div>
          <div className="flex justify-end pt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="bg-slate-600 hover:bg-slate-500 text-white font-medium py-2 px-4 rounded-lg mr-2 transition-colors">Cancel</button>
            <button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Save Changes</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
