import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const EditResource = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resource, setResource] = useState(null);

  useEffect(() => {
    const fetchTargetResource = async () => {
      try {
        const response = await fetch(`http://localhost:5000/resources/${id}`);
        if (response.ok) {
          const data = await response.json();
          setResource(data);
        } else {
          alert('Resource not found.');
          navigate('/dashboard');
        }
      } catch (err) {
        console.error('Error fetching single resource:', err);
      }
    };
    fetchTargetResource();
  }, [id, navigate]);

  const handleChange = (e) => {
    setResource({ ...resource, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/resources/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resource)
      });

      if (response.ok) {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('Failed to update resource record:', err);
    }
  };

  if (!resource) return <div className="text-center py-10">Loading Resource Data...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Modify Resource Settings</h2>
      
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Resource Title</label>
          <input type="text" name="title" value={resource.title} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select name="category" value={resource.category} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="Books">Books / Literature</option>
              <option value="Research">Research Papers</option>
              <option value="Online Course">Online Courses / Video</option>
              <option value="Cheatsheet">Cheatsheets & Guides</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author / Publisher</label>
            <input type="text" name="author" value={resource.author} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description / Notes</label>
          <textarea name="description" value={resource.description} onChange={handleChange} rows="4" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Published</label>
          <input type="date" name="date" value={resource.date} onChange={handleChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={() => navigate('/dashboard')} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">Cancel Changes</button>
          <button type="submit" className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors">Update Database</button>
        </div>
      </form>
    </div>
  );
};

export default EditResource;