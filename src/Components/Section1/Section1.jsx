import { memo } from 'react'
import { Avatar, Box, Typography, Button, Paper } from '@mui/material'
import img1 from '../../assets/images/Icon (7).png'
import AddIcon from '@mui/icons-material/Add';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EuroIcon from '@mui/icons-material/Euro';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';
import { useTranslation } from 'react-i18next';
import img2 from '../../assets/images/Abstract Design (1).png'

const Section1 = memo(() => {
    const { t } = useTranslation()
    
    return (
        <Box sx={{
            maxWidth: '1400px',
            px: { xs: '20px', sm: '30px', md: '40px' },
            py: { xs: '40px', md: '65px' },
            m: 'auto',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' }, 
            gap: { xs: '50px', sm: '30px', md: '80px' },
            alignItems: 'center',
            position: 'relative',
            textAlign: { xs: 'center', sm: 'left' } 
        }}>
            
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '25px',
                alignItems: { xs: 'center', sm: 'start' }, 
                width: { xs: '100%', sm: '50%', md: '650px' }
            }}>
                <Box sx={{
                    bgcolor: '#262626',
                    p: '6px 16px',
                    borderRadius: '61px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'white'
                }}>
                    <Avatar sx={{ width: 20, height: 20 }} src={img1} />
                    <Typography sx={{ fontSize: '14px' }}>{t('text1Section1')}</Typography>
                </Box>

                <Typography sx={{
                    fontSize: { xs: '32px', sm: '38px', md: '48px' }, 
                    fontWeight: 'bold',
                    color: 'white',
                    lineHeight: 1.1
                }}>
                    {t('text2Section1')}
                    <Typography component="span" sx={{
                        color: '#CAFF33',
                        fontSize: 'inherit',
                        fontWeight: 'bold',
                        display: { xs: 'block', sm: 'inline' } 
                    }}> {t('text3Section1')}</Typography>
                </Typography>

                <Typography sx={{
                    color: '#E4E4E7',
                    fontSize: { xs: '14px', md: '16px' },
                    maxWidth: { xs: '100%', sm: '500px' }
                }}>
                    {t('text4Section1')}
                </Typography>

                <Button sx={{
                    color: 'black',
                    bgcolor: '#CAFF33',
                    px: '25px',
                    py: '12px',
                    borderRadius: '82px',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    width: { xs: '100%', sm: 'auto' },
                    '&:hover': { bgcolor: '#b8e62e' }
                }}>
                    {t('text5Section1')}
                </Button>
            </Box>

            <Box sx={{ 
                position: 'relative', 
                width: { xs: '100%', sm: '45%', md: 'auto' }, 
                display: 'flex', 
                justifyContent: 'center' ,
            }}>
                
                <Box component="img" src={img2} sx={{
                    position: 'absolute',
                    top: '20px',
                    right:{ xs:'100px' ,md:'-100px'},
                    width: { xs: '80px', md: '180px' },
                    zIndex: 0,
                    opacity: 0.6
                }} />

                <Box sx={{
                    bgcolor: '#191919',
                    p: { xs: 2, md: 4 },
                    borderRadius: '20px',
                    width: { xs: '100%', sm: '350px', md: '400px' }, 
                    color: 'white',
                    position: 'relative',
                    zIndex: '10',
                    border: '1px solid #262626'
                }}>
                    <Box sx={{
                        position: 'absolute',
                        top: '-15px',
                        left: { xs: '10px', sm: '-20px' },
                        bgcolor: '#262626',
                        p: '8px 16px',
                        borderRadius: '12px',
                        border: '1px solid #333',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5
                    }}>
                        <Avatar sx={{ bgcolor: '#CAFF33', color: 'black', width: 28, height: 28 }}>
                            <AddIcon sx={{ fontSize: 18 }} />
                        </Avatar>
                        <Box>
                            <Typography sx={{ fontWeight: 'bold', fontSize: '14px' }}>+ $5000,00</Typography>
                            <Typography sx={{ color: '#999', fontSize: '10px' }}>{t('text6Section1')}</Typography>
                        </Box>
                    </Box>

                    <Typography sx={{ mt: 3, mb: 2, fontWeight: '500', fontSize: '14px', textAlign: 'left' }}>Your Transactions</Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                        {[
                            { name: t('text8Section1'), op: 1, z: 20, w: '100%' },
                            { name: t('text9Section1'), op: 0.6, z: 10, w: '92%' },
                            { name: t('text10Section1'), op: 0.3, z: 5, w: '85%' }
                        ].map((item, idx) => (
                            <Paper key={idx} sx={{
                                bgcolor: '#262626',
                                p: '12px 18px',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                opacity: item.op,
                                border: '1px solid #333',
                                width: item.w,
                                margin: '0 auto',
                                mt: idx === 0 ? 0 : '-35px', 
                                position: 'relative',
                                zIndex: item.z,
                                boxShadow: '0 -5px 20px rgba(0,0,0,0.5)'
                            }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Avatar sx={{ bgcolor: '#CAFF33', color: 'black', width: 30, height: 30 }}>
                                        <SwapHorizIcon sx={{ fontSize: 18 }} />
                                    </Avatar>
                                    <Box sx={{ textAlign: 'left' }}>
                                        <Typography sx={{ color: '#999', fontSize: '10px' }}>{t('text7Section1')}</Typography>
                                        <Typography sx={{ color: 'white', fontWeight: '500', fontSize: '13px' }}>{item.name}</Typography>
                                    </Box>
                                </Box>
                                <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>-$68.00</Typography>
                            </Paper>
                        ))}
                    </Box>

                    <Typography sx={{ mt: 4, mb: 2, fontWeight: '500', fontSize: '14px', textAlign: 'left' }}>Money Exchange</Typography>
                    <Box sx={{ bgcolor: '#262626', borderRadius: '12px', border: '1px solid #333', overflow: 'hidden' }}>
                        <Box sx={{ display: 'flex' }}>
                            <Box sx={{ flex: 1, p: 1.5, borderRight: '1px solid #333' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                    <Avatar src="https://flagcdn.com/w40/in.png" sx={{ width: 18, height: 18 }} />
                                    <Typography sx={{ fontSize: '12px', fontWeight: 'bold' }}>INR</Typography>
                                </Box>
                                <Typography sx={{ color: '#999', fontSize: '10px', mb: 1 }}>Indian Rupee</Typography>
                                <Typography sx={{ fontSize: '16px', fontWeight: 'bold' }}>5,0000</Typography>
                            </Box>
                            <Box sx={{ flex: 1, p: 1.5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                    <Avatar src="https://flagcdn.com/w40/us.png" sx={{ width: 18, height: 18 }} />
                                    <Typography sx={{ fontSize: '12px', fontWeight: 'bold' }}>USD</Typography>
                                </Box>
                                <Typography sx={{ color: '#999', fontSize: '10px', mb: 1 }}>United States Dollar</Typography>
                                <Typography sx={{ fontSize: '16px', fontWeight: 'bold' }}>12.00</Typography>
                            </Box>
                        </Box>
                    </Box>

                    <Button fullWidth sx={{
                        mt: 2,
                        bgcolor: '#1c1c1c',
                        color: '#CAFF33',
                        borderRadius: '30px',
                        py: 1.2,
                        fontSize: '14px',
                        textTransform: 'none',
                        border: '1px solid #333',
                        '&:hover': { bgcolor: '#262626' }
                    }}>
                        {t('text16Section1')}
                    </Button>
                </Box>

                <Box sx={{
                    position: 'absolute',
                    bottom: '-20px',
                    right: { xs: '0', sm: '-20px', md: '-40px' },
                    display: 'flex',
                    alignItems: 'center',
                    bgcolor: '#22251B',
                    p: '8px 16px',
                    borderRadius: '100px',
                    gap: 1.5,
                    border: '1px solid #262626',
                    zIndex: 20
                }}>
                    <Typography sx={{ color: 'white', fontSize: '11px' }}>Supported Currency</Typography>
                    <Box sx={{ display: 'flex', gap: 0.5, bgcolor: '#111', p: '4px', borderRadius: '40px' }}>
                        {[AttachMoneyIcon, EuroIcon, CurrencyBitcoinIcon].map((Icon, i) => (
                            <Avatar key={i} sx={{ bgcolor: '#262626', width: 22, height: 22, color: '#CAFF33' }}>
                                <Icon sx={{ fontSize: 14 }} />
                            </Avatar>
                        ))}
                    </Box>
                </Box>
            </Box>
        </Box>
    )
})

export default Section1