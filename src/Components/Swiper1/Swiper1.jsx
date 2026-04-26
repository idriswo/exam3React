import { memo } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import { useTranslation } from 'react-i18next';

const Swiper1 = memo(() => {
    const { t } = useTranslation();

    const swiper = [
        {
            name: 'Sara T',
            text: t('Text1Swiper7')
        },
        {
            name: 'John D',
            text: t('Text2Swiper7')
        },
        {
            name: 'Emily G',
            text: t('Text3Swiper7')
        },
        {
            name: 'Michael R',
            text: t('Text4Swiper7')
        }
    ];

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 10, width: '100%' }}>
            
            <IconButton
                className="prev-btn"
                sx={{ border: '1px solid #262626', color: '#CAFF33' }}
            >
                <ArrowBackIcon />
            </IconButton>

            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Swiper
                    loop
                    modules={[Navigation, Autoplay]}
                    navigation={{
                        prevEl: '.prev-btn',
                        nextEl: '.next-btn',
                    }}
                    autoplay={{
                        delay: 1500,
                        disableOnInteraction: false
                    }}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        900: { slidesPerView: 3 }
                    }}
                >
                    {swiper.map((item, index) => (
                        <SwiperSlide key={index}>
                            <Box sx={{ textAlign: 'center', p: 4, borderLeft: { md: '1px solid #262626' } }}>
                                
                                <FormatQuoteIcon
                                    sx={{ color: '#CAFF33', fontSize: 40, mb: 2, transform: 'rotate(180deg)' }}
                                />

                                <Typography sx={{ mb: 4, fontSize: '15px', color: '#E4E4E7', fontFamily: 'Lexend' }}>
                                    "{item.text}"
                                </Typography>

                                <Typography sx={{ color: '#CAFF33', fontWeight: 'bold' }}>
                                    {item.name}
                                </Typography>

                            </Box>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Box>

            <IconButton
                className="next-btn"
                sx={{ border: '1px solid #262626', color: '#CAFF33' }}
            >
                <ArrowForwardIcon />
            </IconButton>

        </Box>
    );
});

export default Swiper1;