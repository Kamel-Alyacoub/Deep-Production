const ButtonGradient = () => {
  return (
    <svg className="block" width={0} height={0}>
      <defs>
        <linearGradient id="btn-left" x1="50%" x2="50%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#FFCA4B" /> 
          <stop offset="50%" stopColor="#FFFF40" /> 
          <stop offset="75%" stopColor="#FFFF00" /> 
          <stop offset="100%" stopColor="#FFD700" /> 
        </linearGradient>
        <linearGradient id="btn-top" x1="100%" x2="0%" y1="50%" y2="50%">
        <stop offset="0%" stopColor="#36454F" /> 
          <stop offset="50%" stopColor="#808080" /> 
          <stop offset="75%" stopColor="#A9A9A9" />
          <stop offset="100%" stopColor="#848884" />
        </linearGradient>
        <linearGradient id="btn-bottom" x1="100%" x2="0%" y1="50%" y2="50%">
        <stop offset="0%" stopColor="#848884" /> 
          <stop offset="50%" stopColor="#A9A9A9" /> 
          <stop offset="75%" stopColor="#808080" />
          <stop offset="100%" stopColor="#36454F" />
        </linearGradient>
        <linearGradient
          id="btn-right"
          x1="14.635%"
          x2="14.635%"
          y1="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFCA4B" /> 
          <stop offset="50%" stopColor="#FFFF40" /> 
          <stop offset="75%" stopColor="#FFFF00" /> 
          <stop offset="100%" stopColor="#FFD700" /> 
        </linearGradient>
      </defs>
    </svg>
  );
};

export default ButtonGradient;
