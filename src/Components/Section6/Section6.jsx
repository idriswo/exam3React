import { memo } from 'react';
import { Box, Typography, Button, Divider } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useTranslation } from 'react-i18next';

const Section6 = memo(() => {
  const { t } = useTranslation()

  return (
    <Box sx={{ bgcolor: '#191919', color: 'white', maxWidth: '1400px', margin: '0 auto', p: { xs: 4, md: 8 } }}>

      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
          <Box component="span" sx={{ color: '#CAFF33' }}>{t('text1Section6')}</Box>{t('text2Section6')}
        </Typography>
        <Typography sx={{ color: '#999' }}>
          {t('text3Section6')}        </Typography>
      </Box>

      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }}>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>

          <Box sx={{ flex: 1, p: 4, borderRadius: '15px', border: '1px solid #262626', bgcolor: '#1A1A1A' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
              {t('text4Section6')}</Typography>
            <Divider sx={{ bgcolor: '#262626', mb: 3 }} />
            <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>
              {t('text5Section6')}
            </Typography>
          </Box>

          <Box sx={{ flex: 1, p: 4, borderRadius: '15px', border: '1px solid #262626', bgcolor: '#1A1A1A' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
              {t('text6Section6')}
            </Typography>
            <Divider sx={{ bgcolor: '#262626', mb: 3 }} />
            <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>
              {t('text7Section6')}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>

          <Box sx={{ flex: 1, p: 4, borderRadius: '15px', border: '1px solid #262626', bgcolor: '#1A1A1A' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
              {t('text8Section6')}
            </Typography>
            <Divider sx={{ bgcolor: '#262626', mb: 3 }} />
            <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>
              {t('text9Section6')}
            </Typography>
          </Box>

          <Box sx={{ flex: 1, p: 4, borderRadius: '15px', border: '1px solid #262626', bgcolor: '#1A1A1A' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
              {t('text10Section6')}
            </Typography>
            <Divider sx={{ bgcolor: '#262626', mb: 3 }} />
            <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>
              {t('text11Section6')}
            </Typography>
          </Box>
        </Box>

      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <Button
          endIcon={<KeyboardArrowDownIcon />}
          sx={{
            color: 'white',
            border: '1px solid #262626',
            borderRadius: '30px',
            px: 4,
            py: 1,
            textTransform: 'none',
            bgcolor: '#1A1A1A',
            '&:hover': { bgcolor: '#262626' }
          }}
        >
          {t('text12Section6')}
        </Button>
      </Box>

    </Box>
  );
})

export default Section6;