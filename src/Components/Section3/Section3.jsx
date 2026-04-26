import { memo } from 'react';
import { Box, Typography, Button, Avatar } from '@mui/material';
import PaymentsIcon from '@mui/icons-material/Payments';
import SavingsIcon from '@mui/icons-material/Savings';
import HomeIcon from '@mui/icons-material/Home';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useTranslation } from 'react-i18next'; 

const Section3 = memo(() => {
    const { t } = useTranslation()
  
    return (
        <Box sx={{ bgcolor: '#191919', maxWidth: '1400px', m: '0 auto', color: 'white', p: { xs: 3, sm: 6 } }}>
            {/* Сарлавҳаҳо */}
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography variant="h3" sx={{ color: '#CAFF33', fontWeight: 'bold', mb: 2, fontSize: { xs: '28px', sm: '48px' } }}>
                    {t('text1Section3')}
                </Typography>
                <Typography sx={{ color: '#999', mb: 8, maxWidth: '700px', m: { xs: '0 auto 60px', sm: '0 0 64px' } }}>
                    {t('text2Section3')}
                </Typography>
            </Box>

            <Box sx={{ 
                display: 'flex', 
                maxWidth: '1350px', 
                // Дар мобилӣ (xs) сутунӣ, дар планшет (sm) ва боло — сатрӣ (компютерӣ)
                flexDirection: { xs: 'column', sm: 'row' }, 
                gap: { xs: 4, sm: 8 }, 
                alignItems: 'center' 
            }}>
                
                {/* ҚИСМИ ЧАП: КАРТОЧКАҲО */}
                <Box sx={{ 
                    bgcolor: '#1C1C1C', 
                    p: 4, 
                    borderRadius: '20px', 
                    border: '1px solid #262626',
                    width: { xs: '100%', sm: '50%' }
                }}>
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                        <Box sx={{ flex: 1, bgcolor: '#111111', p: 3, borderRadius: '15px', textAlign: 'center', border: '1px solid #262626' }}>
                            <Avatar sx={{ bgcolor: '#1A1A1A', m: '0 auto 15px', border: '1px solid #262626' }}>
                                <PaymentsIcon sx={{ color: '#CAFF33' }} />
                            </Avatar>
                            <Typography sx={{ fontSize: '14px' }}>{t('text3Section3')}</Typography>
                        </Box>
                        <Box sx={{ flex: 1, bgcolor: '#111111', p: 3, borderRadius: '15px', textAlign: 'center', border: '1px solid #262626' }}>
                            <Avatar sx={{ bgcolor: '#1A1A1A', m: '0 auto 15px', border: '1px solid #262626' }}>
                                <SavingsIcon sx={{ color: '#CAFF33' }} />
                            </Avatar>
                            <Typography sx={{ fontSize: '14px' }}>{t('text4Section3')}</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Box sx={{ flex: 1, bgcolor: '#111111', p: 3, borderRadius: '15px', textAlign: 'center', border: '1px solid #262626' }}>
                            <Avatar sx={{ bgcolor: '#1A1A1A', m: '0 auto 15px', border: '1px solid #262626' }}>
                                <HomeIcon sx={{ color: '#CAFF33' }} />
                            </Avatar>
                            <Typography sx={{ fontSize: '14px' }}>{t('text5Section3')}</Typography>
                        </Box>
                        <Box sx={{ flex: 1, bgcolor: '#111111', p: 3, borderRadius: '15px', textAlign: 'center', border: '1px solid #262626' }}>
                            <Avatar sx={{ bgcolor: '#1A1A1A', m: '0 auto 15px', border: '1px solid #262626' }}>
                                <MenuBookIcon sx={{ color: '#CAFF33' }} />
                            </Avatar>
                            <Typography sx={{ fontSize: '14px' }}>{t('text6Section3')}</Typography>
                        </Box>
                    </Box>
                </Box>

                {/* ҚИСМИ РОСТ: ТЕКСТ ВА СТАТИСТИКА */}
                <Box sx={{ width: { xs: '100%', sm: '50%' }, textAlign: { xs: 'center', sm: 'left' } }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '24px', sm: '32px' } }}>
                        {t('text7Section3')}
                    </Typography>
                    <Typography sx={{ color: '#999', mb: 6, lineHeight: 1.7 }}>
                        {t('text8Section3')}
                    </Typography>

                    <Box sx={{ 
                        display: 'flex', 
                        flexDirection: { xs: 'column', sm: 'row' }, 
                        gap: 4, 
                        mb: 6,
                        alignItems: { xs: 'center', sm: 'flex-start' } 
                    }}>
                        <Box sx={{ borderRight: { xs: 'none', sm: '1px dashed #333' }, borderBottom: { xs: '1px dashed #333', sm: 'none' }, pr: { sm: 4 }, pb: { xs: 2, sm: 0 }, width: { xs: '100%', sm: 'auto' } }}>
                            <Typography variant="h4" sx={{ color: '#CAFF33', fontWeight: 'bold' }}>78%</Typography>
                            <Typography sx={{ color: '#999', fontSize: '12px' }}>{t('text9Section3')}</Typography>
                        </Box>
                        <Box sx={{ borderRight: { xs: 'none', sm: '1px dashed #333' }, borderBottom: { xs: '1px dashed #333', sm: 'none' }, pr: { sm: 4 }, pb: { xs: 2, sm: 0 }, width: { xs: '100%', sm: 'auto' } }}>
                            <Typography variant="h4" sx={{ color: '#CAFF33', fontWeight: 'bold' }}>63%</Typography>
                            <Typography sx={{ color: '#999', fontSize: '12px' }}>{t('text10Section3')}</Typography>
                        </Box>
                        <Box sx={{ width: { xs: '100%', sm: 'auto' } }}>
                            <Typography variant="h4" sx={{ color: '#CAFF33', fontWeight: 'bold' }}>91%</Typography>
                            <Typography sx={{ color: '#999', fontSize: '12px' }}>{t('text11Section3')}</Typography>
                        </Box>
                    </Box>

                    <Button sx={{ 
                        color: 'white', 
                        border: '1px solid #333', 
                        borderRadius: '30px', 
                        px: 4, 
                        py: 1.5, 
                        width: { xs: '100%', sm: 'auto' },
                        textTransform: 'none',
                        '&:hover': { bgcolor: '#262626' }
                    }}>
                        {t('text12Section3')}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
})

export default Section3;