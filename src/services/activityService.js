export const logActivity = (activities, setActivities, currentUser, action, details) => {
  const activity = {
    id: Date.now(),
    user: currentUser?.name || 'Unknown',
    action,
    details,
    // store ISO timestamp for reliable parsing/formatting later
    timestamp: new Date().toISOString(),
  };
  setActivities(prev => [activity, ...prev]);
};

export const getActivityStats = (activities) => {
  const stats = {
    totalActivities: activities.length,
    searches: activities.filter(a => a.action === 'Searched').length,
    cartAdditions: activities.filter(a => a.action === 'Added to Cart').length,
    orders: activities.filter(a => a.action === 'Completed Order').length,
  };
  return stats;
};