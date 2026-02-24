import Card from '../shared/Card';

const StatsCard = ({ icon: Icon, label, value, trend, iconColor = 'primary' }) => {
  const iconColors = {
    primary: 'bg-primary/20 text-primary',
    teal: 'bg-cyan-500/20 text-cyan-500',
    green: 'bg-green-500/20 text-green-500',
    orange: 'bg-orange-500/20 text-orange-500',
  };

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-400 mb-2">{label}</p>
          <p className="text-2xl font-bold text-white mb-1">{value}</p>
          <p className="text-xs text-gray-500">{trend}</p>
        </div>
        <div className={`w-12 h-12 rounded-full ${iconColors[iconColor]} flex items-center justify-center`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;
