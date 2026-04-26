import {memo} from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PaymentsIcon from '@mui/icons-material/Payments';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useTranslation } from 'react-i18next'; 


const Swiper2 = memo(() => {
      const { t } = useTranslation()

  const productData = [
    {
      title: `${t('text1Swiper2')}`,
      icon: <BusinessCenterIcon sx={{ color: '#CAFF33', fontSize: 35 }} />,
      text: `${t('text5Swiper2')}`
    },
    {
      title: `${t('text2Swiper2')}`,
      icon: <AccountBalanceWalletIcon sx={{ color: '#CAFF33', fontSize: 35 }} />,
      text: `${t('text6Swiper2')}`
    },
    {
      title: `${t('text3Swiper2')}`,
      icon: <PaymentsIcon sx={{ color: '#CAFF33', fontSize: 35 }} />,
      text: `${t('text7Swiper2')}`
    },
    {
      title: `${t('text4Swiper2')}`,
      icon: <PaymentsIcon sx={{ color: '#CAFF33', fontSize: 35 }} />,
      text: `${t('text8Swiper2')}`
    }
  ];

  return (
    <Box sx={{ my: '70px', width: '100%' }}>
      <Swiper
      loop
        modules={[Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 1500, }}
        breakpoints={{
          900: { slidesPerView: 3 }
        }}
        style={{
          '--swiper-pagination-color': '#CAFF33',
          '--swiper-pagination-bullet-inactive-color': '#999',
        }}
      >
        {productData.map((item, index) => (
          <SwiperSlide key={index}>
            <Box sx={{ 
              textAlign: 'center', 
              px: '30px', 
              pb: 6,
              borderRight: { md: '1px solid #262626' } 
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <Avatar sx={{ bgcolor: '#1A1A1A', width: 70, height: 70, border: '1px solid #CAFF33' }}>
                  {item.icon}
                </Avatar>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'white' }}>
                {item.title}
              </Typography>
              <Typography sx={{ color: '#999', lineHeight: 1.6 }}>
                {item.text}
              </Typography>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
})

export default Swiper2;