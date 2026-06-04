import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ResourceCard from '../components/ResourceCard';

const Dashboard = () => {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await fetch('http://localhost:5000/resources');
      const data = await response.json();
      setResources(data);
    } catch (error) {
      console.error("Error fetching resources:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this resource?")) {
      try {
        const response = await fetch(`http://localhost:5000/resources/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setResources(resources.filter(res => res.id !== id));
        }
      } catch (error) {
        console.error("Error deleting resource:", error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Resource Dashboard</h1>
        <Link to="/add-resource" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          + Add New Resource
        </Link>
      </div>

      {resources.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No resources found. Add some to get started!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <ResourceCard 
              key={resource.id} 
              resource={resource} 
              onDelete={handleDelete} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;