import { memo, useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import axios from 'axios';
import DeleteIcon from '@mui/icons-material/Delete';

const APIURL = 'http://37.27.29.18:8001/api/to-dos';
const APIIMG = 'http://37.27.29.18:8001/images/';

const Swager = memo(() => {
  const [data, setData] = useState([]);

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const [infoItem, setInfoItem] = useState(null);

  const getData = async () => {
    try {
      const res = await axios.get(APIURL);
      setData(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(APIURL, {
        name,
        description
      });
      setName('');
      setDescription('');
      setOpenAdd(false);
      getData();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${APIURL}/${id}`);
      getData();
    } catch (err) {
      console.log(err);
    }
  };

  const handleOpenEdit = (item) => {
    setEditId(item.id);
    setEditName(item.name);
    setEditDescription(item.description);
    setOpenEdit(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(APIURL, {
        id: editId,
        name: editName,
        description: editDescription
      });
      setOpenEdit(false);
      setEditId(null);
      getData();
    } catch (err) {
      console.log(err);
    }
  };

  const handleOpenInfo = (item) => {
    setInfoItem(item);
    setOpenInfo(true);
  };

  return (
    <>
      <Box sx={{ bgcolor: '#191919', color: 'white', maxWidth: '1400px', mx: 'auto', p: 4 }}>
        <Box sx={{
          display:'flex',
          alignItems:'center',
          justifyContent:'space-between',
          py:4
        }}>
          <Typography variant="h4" sx={{ color: '#CAFF33', mb: 3, fontWeight: 'bold' }}>
            Data List
          </Typography>

          <Button
            onClick={() => setOpenAdd(true)}
            sx={{ bgcolor: '#CAFF33', color: 'black', mb: 3, borderRadius: '30px', px: 3 }}
          >
            Add
          </Button>
        </Box>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          loop
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {data.map((item) => (
            <SwiperSlide key={item.id}>
              <Box
                sx={{
                  bgcolor: '#1C1C1C',
                  p: 3,
                  borderRadius: '15px',
                  border: '1px solid #262626',
                  height: '240px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <Box>
                  <Typography sx={{ color: '#CAFF33', fontWeight: 'bold' }}>
                    {item.name}
                  </Typography>

                  <Typography sx={{ color: '#999', fontSize: '14px', mt: 1 }}>
                    {item.description}
                  </Typography>

                  {item.images?.[0] && (
                    <Avatar
                      sx={{ width: 55, height: 55, mt: 2 }}
                      src={`${APIIMG}${item.images[0].imageName}`}
                    />
                  )}
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                  <Button onClick={() => handleOpenInfo(item)} sx={{ color: '#CAFF33' }}>
                    Info
                  </Button>

                  <Button onClick={() => handleOpenEdit(item)} sx={{ color: '#CAFF33' }}>
                    Edit
                  </Button>

                  <Button onClick={() => handleDelete(item.id)} sx={{ color: 'red' }}>
                    <DeleteIcon />
                  </Button>
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>

      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth="sm">
        <Box component="form" onSubmit={handleAdd}>
          <DialogTitle>Add Data</DialogTitle>

          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
            />
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#CAFF33', color: 'black' }}>
              Add
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth maxWidth="sm">
        <Box component="form" onSubmit={handleUpdate}>
          <DialogTitle>Edit Data</DialogTitle>

          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              fullWidth
            />
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#CAFF33', color: 'black' }}>
              Update
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <Dialog open={openInfo} onClose={() => setOpenInfo(false)} fullWidth maxWidth="sm">
        <DialogTitle>Info</DialogTitle>

        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography>Name: {infoItem?.name}</Typography>
          <Typography>Description: {infoItem?.description}</Typography>

          {infoItem?.images?.[0] && (
            <Avatar
              sx={{ width: 80, height: 80 }}
              src={`${APIIMG}${infoItem.images[0].imageName}`}
            />
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenInfo(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
});

export default Swager;