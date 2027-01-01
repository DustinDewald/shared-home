import { useState } from 'react';
import './textfield.scss'
import { VisibilityIcon } from '../../../assets/icons/icons';

type TextfieldProps = {
  value: string,
  setValue(value: string): void,
  isPassword?: boolean,
  label?: string
}

function Textfield({value, setValue, isPassword=false, label=''}: TextfieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [revealPassword, setRevealPassword] = useState(isPassword);
  const isFloating = isFocused || value.length > 0;

  const handleRevealPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation()
    setRevealPassword(!revealPassword);
  }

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
      <input type={revealPassword ? 'password' : 'text'} className='c-textfield c-textfield__input' 
        value={value} 
        onChange={(e) => setValue(e.target.value)} 
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)} />
      
      { isPassword && (
        <button className='c-textfield__password-reveal' onClick={(e) => handleRevealPassword(e)}><VisibilityIcon customClass='c-textfield__password-reveal--icon' color='#878787' size={26} isVisible={revealPassword}/></button>
      )}
    </div>
  )
}

export default Textfield
