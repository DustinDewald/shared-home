import { useState } from 'react';
import './textfield.scss'

type TextfieldProps = {
  value: string,
  setValue(value: string): void,
  isPassword?: boolean,
  label?: string
}

function Textfield({value, setValue, isPassword, label=''}: TextfieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isFloating = isFocused || value.length > 0;

  return (
    <div className={`c-textfield ${isFocused? 'focus-in' : ''}`}>
      {label != '' && (
        <div className={`c-textfield__label-row ${isFloating? 'floating': ''}`}>
          <div className='c-textfield__label--leading'></div>
          <div className='c-textfield__label--center'>
            <label className='c-textfield c-textfield__label'>{label}</label>
          </div>
          <div className='c-textfield__label--trailing'></div>
        </div>
      )}
      <input type={isPassword ? 'password' : 'text'} className='c-textfield c-textfield__input' 
        value={value} 
        onChange={(e) => setValue(e.target.value)} 
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)} />
    </div>
  )
}

export default Textfield
