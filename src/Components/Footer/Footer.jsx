import { memo } from 'react';
import { Box, Typography, Divider, IconButton, Avatar } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import img1 from '../../assets/images/shape-30.png';

import { useTranslation } from 'react-i18next';

const Footer = memo(() => {
  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: '#1C1C1C', color: 'white', pt: 8, pb: 4, px: { xs: 4, md: 8 } }}>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 6 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
          <Avatar sx={{ borderRadius: '0px' }} src={img1} />
          <Typography variant="h5" sx={{ fontWeight: 'bold', letterSpacing: '1px' }}>
            YourBanK
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 4 }}>
          <Typography sx={{ color: '#E4E4E7', fontSize: '14px', '&:hover': { color: '#CAFF33' } }}>
            {t('Text1Footer')}
          </Typography>

          <Typography sx={{ color: '#E4E4E7', fontSize: '14px', '&:hover': { color: '#CAFF33' } }}>
            {t('Text2Footer')}
          </Typography>

          <Typography sx={{ color: '#E4E4E7', fontSize: '14px', '&:hover': { color: '#CAFF33' } }}>
            {t('Text3Footer')}
          </Typography>

          <Typography sx={{ color: '#E4E4E7', fontSize: '14px', '&:hover': { color: '#CAFF33' } }}>
            {t('Text4Footer')}
          </Typography>
        </Box>

      </Box>

      <Divider sx={{ bgcolor: '#262626', mb: 6 }} />

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'center',
          alignItems: 'center',
          gap: { xs: 3, md: 6 },
          mb: 8
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <EmailIcon sx={{ color: '#CAFF33', fontSize: '20px' }} />
          <Typography sx={{ fontSize: '14px' }}>
            {t('Text5Footer')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PhoneIcon sx={{ color: '#CAFF33', fontSize: '20px' }} />
          <Typography sx={{ fontSize: '14px' }}>
            {t('Text6Footer')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LocationOnIcon sx={{ color: '#CAFF33', fontSize: '20px' }} />
          <Typography sx={{ fontSize: '14px' }}>
            {t('Text7Footer')}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ bgcolor: '#262626', mb: 4 }} />

      <Box
        sx={{
          bgcolor: '#1A1A1A',
          p: 2,
          borderRadius: '50px',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          border: '1px solid #262626'
        }}
      >
        <Box sx={{ display: 'flex', gap: 1 }}>
          {[FacebookIcon, TwitterIcon, LinkedInIcon].map((Icon, index) => (
            <IconButton
              key={index}
              sx={{
                bgcolor: '#CAFF33',
                color: 'black',
                '&:hover': { bgcolor: '#b8e62e' },
                width: 35,
                height: 35
              }}
            >
              <Icon sx={{ fontSize: '18px' }} />
            </IconButton>
          ))}
        </Box>

        <Typography sx={{ color: '#999', fontSize: '13px', my: { xs: 2, md: 0 } }}>
          {t('Text8Footer')}
        </Typography>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Typography sx={{ color: '#999', fontSize: '13px' }}>
            {t('Text9Footer')}
          </Typography>

          <Typography sx={{ color: '#999', fontSize: '13px', borderLeft: '1px solid #333', pl: 2 }}>
            {t('Text10Footer')}
          </Typography>
        </Box>
      </Box>

    </Box>
  );
});

export default Footer;