import './navbar.scss'
import { Card } from '../../components/ui/card/card'
import Button from '../../components/input/button/button'
import { useAuth } from '../../context/authContext'

type NavbarProps = {
  navigateTo(pageName: string): void,
  activePage: string,
}

function Navbar({navigateTo, activePage}: NavbarProps) {
  const { user, logout} = useAuth();

  const navItems = [
    {id: 'home', label: 'Übersicht'},
    {id: 'calendar', label: 'Kalender'},
    {id: 'chores', label: 'Aufgaben'},
    {id: 'pantry', label: 'Voratskammer'},
  ]

  const handleNavItemClick = (pageName: string): void => {
    navigateTo(pageName);
  }

  const handleAuthClick = (authMethod: string): void => {
    navigateTo(authMethod);
  }

  return (
    <section className='navbar__wrapper'>
      <Card type='wide' width={'auto'} height={50} shadow={false}>
        <div className="navbar navbar__container">
          {navItems.map((item) => (
            <div className='navbar__navItem--wrapper'>
            <button 
              className={`navbar__navItem ${activePage === item.id ? 'navbar__navItem--active' : ''}`} 
              key={item.id} 
              onClick={() => handleNavItemClick(item.id)}>
                <p>{item.label}</p>
                <div className={`pseudo-bg ${activePage === item.id ? 'pseudo-bg__visible' : ''}`}></div>
            </button>
            </div>
          ))}
        </div>
      </Card>
      {!user ? (
        <div className='navbar__auth'>
          <Button type='secondary' handleClick={() => handleAuthClick('login')} text='Login'></Button>
          <Button type='primary' handleClick={() => handleAuthClick('register')} text='Registrieren'></Button>
        </div>
      ) : (
        <Button type='secondary' handleClick={logout} text={user.username}/>
      )}
    </section>
  )
}

export default Navbar