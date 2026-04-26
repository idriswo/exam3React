import { memo, useState } from 'react';
import {
  Box,
  Avatar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import img1 from '../../assets/images/shape-30.png';
import { useTranslation } from "react-i18next";

const Header = memo(() => {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  };

  const LangSelect = (
    <select
      value={i18n.language}
      onChange={(e) => changeLang(e.target.value)}
      style={{
        padding: "5px 10px",
        borderRadius: "20px",
        background: "white",
        color: "black"
      }}
    >
      <option value="en">EN</option>
      <option value="ru">RU</option>
      <option value="tj">TJ</option>
    </select>
  );

  const drawer = (
    <Box sx={{ width: 250, bgcolor: '#1C1C1C', height: '100%', color: 'white', p: 2 }}>

      {/* LANGUAGE IN MOBILE */}
      <Box sx={{ mb: 2 }}>
        {LangSelect}
      </Box>

      <List>
        {['textHeader1', 'textHeader2', 'textHeader3', 'textHeader4'].map((text) => (
          <ListItem key={text} sx={{ borderBottom: '1px solid #262626' }}>
            <ListItemText primary={t(text)} />
          </ListItem>
        ))}
      </List>

      <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Button sx={{ color: 'white' }}>{t('textHeader5')}</Button>
        <Button sx={{ color: 'black', bgcolor: '#CAFF33', borderRadius: '82px' }}>
          {t('textHeader6')}
        </Button>
      </Box>

    </Box>
  );

  return (
    <>
      <Box
        sx={{
          maxWidth: '1350px',
          width: '95%',
          mx: 'auto',
          my: '25px',
          px: 3,
          py: 2,
          borderRadius: '100px',
          bgcolor: '#1C1C1C',
          border: '1px solid #262626',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'white' }}>
          <Avatar src={img1} sx={{ borderRadius: 0 }} />
          <Typography sx={{ fontWeight: 'bold' }}>
            YourBanK
          </Typography>
        </Box>

        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 3, color: 'white' }}>
          <Typography>{t('textHeader1')}</Typography>
          <Typography>{t('textHeader2')}</Typography>
          <Typography>{t('textHeader3')}</Typography>
          <Typography>{t('textHeader4')}</Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>

          {/* LANGUAGE (desktop + tablet) */}
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            {LangSelect}
          </Box>

          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 2 }}>
            <Button sx={{ color: 'white' }}>{t('textHeader5')}</Button>
            <Button sx={{ bgcolor: '#CAFF33', color: 'black' }}>
              {t('textHeader6')}
            </Button>
          </Box>

          {/* MOBILE MENU */}
          <IconButton
            onClick={toggleDrawer}
            sx={{ display: { sm: 'none' }, bgcolor: '#CAFF33' }}
          >
            <MenuIcon />
          </IconButton>

        </Box>
      </Box>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer}
      >
        {drawer}
      </Drawer>
    </>
  );
});

export default Header;