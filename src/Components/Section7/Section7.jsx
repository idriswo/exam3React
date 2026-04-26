import { memo } from 'react';
import { Box, Typography, Button } from '@mui/material';
import Swiper1 from '../Swiper1/Swiper1';
import { useTranslation } from 'react-i18next';

const Section7 = memo(() => {
  const { t } = useTranslation();

  return (
    <Box sx={{ 
      bgcolor: '#191919', 
      color: 'white', 
      maxWidth: '1400px', 
      margin: '0 auto', 
      p: { xs: 3, sm: 6, md: 8 } 
    }}>
      
      {/* ҚИСМИ БОЛОӢ (САРЛАВҲА ВА ТУГМАҲОИ ГУЗАРГАР) */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: { xs: 'center', sm: 'flex-end' }, 
        textAlign: { xs: 'center', sm: 'left' },
        mb: { xs: 5, sm: 8 },
        gap: { xs: 3, sm: 0 }
      }}>
        
        <Box sx={{ maxWidth: '600px' }}>
          <Typography variant="h3" sx={{ 
            fontWeight: 'bold', 
            mb: 2,
            fontSize: { xs: '28px', sm: '38px', md: '48px' } 
          }}>
            {t('Text1Section7')}{' '}
            <Box component="span" sx={{ color: '#CAFF33' }}>
              {t('Text2Section7')}
            </Box>
          </Typography>

          <Typography sx={{ color: '#999', fontSize: { xs: '14px', sm: '16px' } }}>
            {t('Text3Section7')}
          </Typography>
        </Box>

        <Box sx={{ 
          bgcolor: '#1A1A1A', 
          p: 0.5, 
          borderRadius: '50px', 
          border: '1px solid #262626', 
          display: 'flex',
          width: 'fit-content'
        }}>
          <Button sx={{ 
            bgcolor: '#CAFF33', 
            color: 'black', 
            borderRadius: '40px', 
            px: { xs: 2, sm: 3 }, 
            fontSize: { xs: '12px', sm: '14px' },
            textTransform: 'none' 
          }}>
            {t('Text4Section7')}
          </Button>

          <Button sx={{ 
            color: 'white', 
            px: { xs: 2, sm: 3 }, 
            fontSize: { xs: '12px', sm: '14px' },
            textTransform: 'none' 
          }}>
            {t('Text5Section7')}
          </Button>
        </Box>

      </Box>

      {/* SWIPER */}
      <Box sx={{ mb: { xs: 6, sm: 10 } }}>
        <Swiper1 />
      </Box>

      {/* БАННЕРИ ПОЁНӢ (CTA SECTION) */}
      <Box
        sx={{
          bgcolor: '#1A1A1A',
          borderRadius: '20px',
          p: { xs: '30px', sm: '20px', md: '40px' },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: { xs: 'center', sm: 'left' },
          backgroundImage: 'radial-gradient(circle at top left, #262626, transparent)',
          border: '1px solid #262626',
          gap: { xs: 4, sm: 0 }
        }}
      >
        <Box sx={{ maxWidth: '750px' }}>
          <Typography variant="h4" sx={{ 
            fontWeight: 'bold', 
            mb: 2,
            fontSize: { xs: '22px', sm: '28px', md: '34px' } 
          }}>
            {t('Text6Section7')}{' '}
            <Box component="span" sx={{ color: '#CAFF33' }}>
              {t('Text7Section7')}
            </Box>
          </Typography>

          <Typography sx={{ color: '#999', fontSize: { xs: '14px', sm: '16px' } }}>
            {t('Text8Section7')}
          </Typography>
        </Box>

        <Button
          sx={{
            bgcolor: '#CAFF33',
            color: 'black',
            borderRadius: '30px',
            px: 5,
            py: '12px',
            fontWeight: 'bold',
            textTransform: 'none',
            fontSize: { xs: '14px', sm: '16px' },
            width: { xs: '100%', sm: 'auto' }, 
            '&:hover': { bgcolor: '#b8e62e' }
          }}
        >
          {t('Text9Section7')}
        </Button>
      </Box>

    </Box>
  );
});

export default Section7;