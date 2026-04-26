import { Box, Typography, Button } from '@mui/material';
import CallMadeIcon from '@mui/icons-material/CallMade'; // Иконкаи тирча (Arrow)
import { memo } from 'react';
import { useTranslation } from 'react-i18next';


const Section5 = memo(() => {
  const { t } = useTranslation()

  return (
    <Box sx={{ bgcolor: '#191919', color: 'white', maxWidth: '1400px', m: 'auto', p: { xs: 4, md: 8 } }}>

      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>{t('text1Section5')}<Box component="span" sx={{ color: '#CAFF33' }}> {t('text2Section5')} </Box>
        </Typography>
        <Typography sx={{ color: '#999', maxWidth: '800px' }}>
          {t('text3Section5')}        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>

        <Box sx={{
          width: { xs: '100%', md: '250px' },
          bgcolor: '#1A1A1A',
          p: 3,
          borderRadius: '15px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          height: 'fit-content'
        }}>
          <Button sx={{
            color: '#CAFF33',
            bgcolor: '#111111',
            borderRadius: '30px',
            textTransform: 'none',
            py: 1.5,
            border: '1px solid #262626'
          }}>
            {t('text4Section5')}
          </Button>
          <Button sx={{ color: 'white', textTransform: 'none', py: 1.5 }}>
            {t('text5Section5')}
          </Button>
          <Button sx={{ color: 'white', textTransform: 'none', py: 1.5 }}>
            {t('text6Section5')}
          </Button>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, mb: 3 }}>

            <Box sx={{
              flex: 1, bgcolor: '#1A1A1A', p: 4, borderRadius: '15px', border: '1px solid #262626',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{t('text7Section5')}</Typography>
                <CallMadeIcon sx={{ color: '#CAFF33' }} />
              </Box>
              <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>{t('text8Section5')}</Typography>
            </Box>

            <Box sx={{
              flex: 1, bgcolor: '#1A1A1A', p: 4, borderRadius: '15px', border: '1px solid #262626',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{t('text9Section5')}</Typography>
                <CallMadeIcon sx={{ color: '#CAFF33' }} />
              </Box>
              <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>
{t('text10Section5')}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3 }}>

            <Box sx={{
              flex: 1, bgcolor: '#1A1A1A', p: 4, borderRadius: '15px', border: '1px solid #262626',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{t('text11Section5')}</Typography>
                <CallMadeIcon sx={{ color: '#CAFF33' }} />
              </Box>
              <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>
{t('text12Section5')}
              </Typography>
            </Box>

            <Box sx={{
              flex: 1, bgcolor: '#1A1A1A', p: 4, borderRadius: '15px', border: '1px solid #262626',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{t('text13Section5')}</Typography>
                <CallMadeIcon sx={{ color: '#CAFF33' }} />
              </Box>
              <Typography sx={{ color: '#999', fontSize: '14px', lineHeight: 1.6 }}>
{t('text14Section5')}
              </Typography>
            </Box>
          </Box>
        </Box>

      </Box>
    </Box>
  );
})

export default Section5;