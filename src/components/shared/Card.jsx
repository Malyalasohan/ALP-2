const Card = ({ children, className = '', title, icon: Icon }) => {
  return (
    <div className={`glass-card ${className}`}>
      {title && (
        <div className="flex items-center space-x-2 mb-4 pb-3 border-b border-gray-700/50">
          {Icon && <Icon className="h-5 w-5 text-primary" />}
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
