
export const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-emerald-400';
      case 'Medium': return 'text-amber-400';
      case 'High': return 'text-rose-500';
      default: return 'text-slate-500';
    }
  };

  export const getRiskBg = (level: string) => {
    switch (level) {
      case 'Low': return 'bg-emerald-500';
      case 'Medium': return 'bg-amber-500';
      case 'High': return 'bg-rose-500';
      default: return 'bg-slate-500';
    }
  };