import { useState } from 'react'
import './navbar.scss'
import { Card } from '../../components/ui/card/card'
import Button from '../../components/input/button/button'

type NavbarProps = {
  navigateTo(pageName: string): void,
}

function Navbar({navigateTo}: NavbarProps) {
  const [activeTab, setActiveTab] = useState('home');
  const [isAuth, setIsAuth] = useState(false);

  const navItems = [
    {id: 'home', label: 'Übersicht'},
    {id: 'calendar', label: 'Kalender'},
    {id: 'pantry', label: 'Voratskammer'},
    {id: 'shoppingList', label: 'Einkaufsliste'}
  ]

  const handleNavItemClick = (pageName: string): void => {
    setActiveTab(pageName);
    navigateTo(pageName);
  }

  const handleRegisterClick = (): void => {
    setActiveTab('');
    navigateTo('register');
  }

  return (
    <section className='navbar__wrapper'>
      <Card type='wide' width={'auto'} height={50} shadow={false}>
        <div className="navbar navbar__container">
          {navItems.map((item) => (
            <button 
              className={`navbar__navItem ${activeTab === item.id ? 'navbar__navItem--active' : ''}`} 
              key={item.id} 
              onClick={() => handleNavItemClick(item.id)}>
                <p>{item.label}</p>
                <div className={`pseudo-bg ${activeTab === item.id ? 'pseudo-bg__visible' : ''}`}></div>
            </button>
          ))}
        </div>
      </Card>
      {!isAuth ? (
        <div className='navbar__auth'>
          <Button type='secondary' handleClick={() => setIsAuth(true)} text='Login'></Button>
          <Button type='primary' handleClick={handleRegisterClick} text='Registrieren'></Button>
        </div>
      ) : (
        <Button type='secondary' handleClick={() => setIsAuth(false)} text='P'/>
      )}
    </section>
  )
}

export default Navbar