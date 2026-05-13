import { useState } from 'react';

interface Props {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  isLast?: boolean;
  required?: boolean;
  type?: string;
  options?: string[];
}

export const SearchField = ({ label, placeholder, icon, isLast, required = false, type = 'text', options }: Props) => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState('');
  const [showOptions, setShowOptions] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => {
    setIsFocused(false);
    if (!options) setShowOptions(false);
  };

  const handleSelectOption = (option: string) => {
    setValue(option);
    setShowOptions(false);
  };

  return (
    <div className={`relative flex flex-col px-4 py-3 transition-all duration-200 ${!isLast ? 'border-r border-slate-200 dark:border-slate-700' : ''}`}>
      <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mb-2 flex items-center gap-1">
        {label}
        {required && <span className="text-red-500" aria-label="requerido">*</span>}
      </label>
      
      <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border-2 transition-all duration-200 ${
        isFocused
          ? 'border-secondary bg-secondary/5 dark:bg-secondary/10'
          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-slate-600'
      }`}>
        <span className={`flex-shrink-0 transition-colors duration-200 ${
          isFocused ? 'text-secondary' : 'text-slate-400 dark:text-slate-500'
        }`}>
          {icon}
        </span>
        
        <div className="flex-1 relative">
          <input 
            type={type}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (options) setShowOptions(true);
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            aria-label={label}
            aria-required={required}
            className="w-full bg-transparent border-none p-0 focus:ring-0 focus:outline-none text-slate-900 dark:text-white font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
          />
          
          {/* Dropdown de opciones */}
          {options && showOptions && (
            <div className="absolute top-full left-0 right-0 mt-2 z-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg max-h-48 overflow-y-auto">
              {options.map((option) => (
                <button
                  key={option}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelectOption(option);
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-secondary/10 dark:hover:bg-secondary/20 text-slate-900 dark:text-white transition-colors duration-150 text-sm first:rounded-t-lg last:rounded-b-lg"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};