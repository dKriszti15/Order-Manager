import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useKeycloak } from '@react-keycloak/web';
import { useTranslation } from 'react-i18next';
import { Button, ButtonGroup } from '@mui/material';
import { useTheme } from '../context/themeContext';
import LanguageSelector from './LanguageSelector';

function Navbar() {
  const { theme, setTheme } = useTheme();
  const { keycloak } = useKeycloak();
  const [userName, setUserName] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    if (keycloak.authenticated) {
      keycloak.loadUserInfo().then((userInfo) => {
        const username = (userInfo as { preferred_username: string }).preferred_username;
        setUserName(username);

        const savedTheme = localStorage.getItem(`theme_${username}`);
        if (savedTheme) {
          setTheme(savedTheme as 'light' | 'dark' | 'night');
        }
      });
    }
  }, [keycloak.authenticated]);

  const handleThemeChange = (selectedTheme: 'light' | 'dark' | 'night') => {
    setTheme(selectedTheme);

    if (userName) {
      localStorage.setItem(`theme_${userName}`, selectedTheme);
    }
  };

  const getButtonColor = () => {
    switch (theme) {
      case 'light':
        return '#1976d2';
      case 'dark':
        return '#1c1c1c';
      case 'night':
        return '#000000';
      default:
        return '#1976d2';
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        padding: '10px 0',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        backgroundColor: getButtonColor(),
      }}
    >
      <ButtonGroup
        variant="contained"
        aria-label="Theme switcher"
        sx={{
          backgroundColor: getButtonColor(),
        }}
      >
        {!keycloak.authenticated ? (
          <Button onClick={() => keycloak.login()}>{t('login')}</Button>
        ) : (
          <Button onClick={() => keycloak.logout()}>
            {t('logout')}, {userName}
          </Button>
        )}

        <Button onClick={() => handleThemeChange('light')}>{t('lightTheme')}</Button>
        <Button onClick={() => handleThemeChange('dark')}>{t('darkTheme')}</Button>
        <Button onClick={() => handleThemeChange('night')}>{t('nightTheme')}</Button>

        <Button>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
            {t('home')}
          </Link>
        </Button>

        <LanguageSelector />
      </ButtonGroup>
    </div>
  );
}

export default Navbar;
