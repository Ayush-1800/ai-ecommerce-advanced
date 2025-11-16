import React from 'react';
import { Clock } from 'lucide-react';

const ActivityLog = ({ activities }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">User Activities</h2>
      {activities && activities.length > 0 ? (
        <div className="space-y-4 max-h-[60vh] overflow-auto">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
            >
              <Clock className="text-gray-400" size={20} />
              <div className="w-full">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-gray-900 font-semibold">{activity.action}</p>
                    {activity.details && (
                      <p className="text-sm text-gray-700">{activity.details}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">by {activity.user}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      {activity.timestamp ? new Date(activity.timestamp).toLocaleString() : ''}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-8">No activities to display</p>
      )}
    </div>
  );
};

export default ActivityLog;