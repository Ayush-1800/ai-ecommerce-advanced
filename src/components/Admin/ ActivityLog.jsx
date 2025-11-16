import React from 'react';
import { Activity, Eye } from 'lucide-react';

const ActivityLog = ({ activities }) => {
  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Activity className="text-indigo-600" />
          Real-Time User Activity Log
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          Monitor all customer interactions and behaviors
        </p>
      </div>
      <div className="p-6">
        {activities.length === 0 ? (
          <div className="text-center py-16">
            <Eye size={56} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg font-medium">No user activities yet</p>
            <p className="text-gray-400 text-sm mt-1">
              Customer actions will appear here in real-time
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {activities.map(activity => (
              <div 
                key={activity.id} 
                className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition border border-gray-200"
              >
                <div className="bg-indigo-100 p-3 rounded-lg">
                  <Activity className="text-indigo-600" size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-gray-800">{activity.user}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-indigo-600 font-medium">{activity.action}</span>
                    </div>
                    <span className="text-sm text-gray-500 whitespace-nowrap">
                      {activity.timestamp}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{activity.details}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityLog;