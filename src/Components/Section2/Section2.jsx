import { Box, Typography, Button } from '@mui/material';
import { memo } from 'react'
import Swiper2 from '../Swiper2/Swiper2';
import { useTranslation } from 'react-i18next';

const Section2 = memo(() => {
    const { t } = useTranslation()

    return (
        <>
            <Box sx={{ 
                color: 'white', 
                p: { xs: 2, sm: 4, md: 6 }, // Паддинг дар мобилӣ камтар
                maxWidth: '1400px', 
                m: 'auto', 
            }}>

                <Box sx={{
                    display: 'flex',
                    // Дар мобилӣ (xs) сутунӣ, аз планшет (sm) сар карда сатрӣ мешавад
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    // Дар мобилӣ элементҳо дар марказ, дар планшет дар поён (baseline)
                    alignItems: { xs: 'center', sm: 'flex-end' },
                    textAlign: { xs: 'center', sm: 'left' },
                    gap: { xs: 3, sm: 0 },
                    mb: { xs: 5, sm: 8 }
                }}>
                    <Box sx={{ maxWidth: '700px' }}>
                        <Typography 
                            variant="h3" 
                            sx={{ 
                                fontWeight: 'bold', 
                                mb: 2,
                                fontSize: { xs: '28px', sm: '36px', md: '48px' } // Андозаи шрифт вобаста ба экран
                            }}
                        > 
                            {t('text1Section2')}  <Box component="span" sx={{ color: '#CAFF33' }}>{t('text2Section2')}</Box>
                        </Typography>
                        <Typography sx={{ color: '#999', fontSize: { xs: '14px', sm: '16px' } }}>
                            {t('text3Section2')}
                        </Typography>
                    </Box>

                    <Box sx={{
                        bgcolor: '#1A1A1A',
                        p: 1,
                        borderRadius: '50px',
                        display: 'flex',
                        border: '1px solid #262626',
                        width: 'fit-content' // Барои он ки дар мобилӣ тамоми экранро нагирад
                    }}>
                        <Button sx={{
                            bgcolor: '#CAFF33',
                            color: 'black',
                            borderRadius: '40px',
                            px: { xs: 2, sm: 3 },
                            textTransform: 'none',
                            fontWeight: 'bold',
                            '&:hover': { bgcolor: '#b8e62e' }
                        }}>
                            {t('text4Section2')}
                        </Button>
                        <Button sx={{
                            color: 'white',
                            px: { xs: 2, sm: 3 },
                            textTransform: 'none'
                        }}>
                            {t('text5Section2')}
                        </Button>
                    </Box>
                </Box>

                <Swiper2 />
            </Box>
        </>
    );
})

export default Section2