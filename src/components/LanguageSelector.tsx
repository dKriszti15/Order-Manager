import React, { useEffect, useState } from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import { useTranslation } from 'react-i18next';
import 'flag-icons/css/flag-icons.min.css';
import { useKeycloak } from '@react-keycloak/web';

function LanguageSelector() {
  const { i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { keycloak } = useKeycloak();
  const [currentFlag, setCurrentFlag] = useState('en');

  const languages = [
    { code: 'en', name: 'English', flag: 'gb' },
    { code: 'hu', name: 'Magyar', flag: 'hu' },
    { code: 'ru', name: 'Русский', flag: 'ru' },
  ];

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (code: string, flag: string) => {
    i18n.changeLanguage(code);
    setCurrentFlag(flag);
    if (keycloak.authenticated) {
      keycloak.loadUserInfo().then((userInfo) => {
        const username = (userInfo as { preferred_username: string }).preferred_username;
        localStorage.setItem(`locale_${username}`, code);
      });
    }

    handleMenuClose();
  };

  useEffect(() => {
    i18n.changeLanguage('en');
    setCurrentFlag('gb');
    if (keycloak.authenticated) {
      keycloak.loadUserInfo().then((userInfo) => {
        const username = (userInfo as { preferred_username: string }).preferred_username;

        const savedLocale = localStorage.getItem(`locale_${username}`);
        if (savedLocale) {
          i18n.changeLanguage(savedLocale);
          setCurrentFlag(`${savedLocale}`);
          if (savedLocale === 'en') {
            setCurrentFlag('gb');
          }
        }
      });
    }
  }, [keycloak.authenticated, i18n]);

  return (
    <div>
      <Button onClick={handleMenuOpen}>
        <span className={`fi fi-${currentFlag}`} style={{ width: '25px', height: '25px' }} />
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        {languages.map(({ code, name, flag }) => (
          <MenuItem key={code} onClick={() => handleLanguageChange(code, flag)} disabled={i18n.language === code}>
            <span className={`fi fi-${flag} mr-2`} />
            <span>{name}</span>
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}

export default LanguageSelector;
