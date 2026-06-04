import React from 'react';
import { Link } from 'react-router-dom';

const ResourceCard = ({ resource, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded-full">
          {resource.category}
        </span>
        <span className="text-xs text-gray-400">{resource.date}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{resource.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{resource.description}</p>
      <div className="text-xs text-gray-500 mb-4">By: <span className="font-medium">{resource.author}</span></div>
      
      <div className="flex justify-end space-x-3 border-t pt-4">
        <Link 
          to={`/edit-resource/${resource.id}`} 
          className="px-3 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium rounded-md transition-colors"
        >
          Edit
        </Link>
        <button 
          onClick={() => onDelete(resource.id)} 
          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ResourceCard;