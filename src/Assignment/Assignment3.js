import React, { useState } from 'react';
import PropTypes from 'prop-types';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { TextField } from '@mui/material';

const drawerWidth = 240;
const navItems = ['Home', 'About', 'Contact'];

const Assignment3 = (props) => {
  const { window } = props;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState('Home');
  const [formData, setFormData] = useState({
    name: '',
    place: '',
    contactNumber: '',
    email: '',
    dob: '',
    aadharNumber: '',
  });

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleNavClick = (page) => {
    setSelectedPage(page);
    if (page === 'Contact') {
      setFormData({
        name: '',
        place: '',
        contactNumber: '',
        email: '',
        dob: '',
        aadharNumber: '',
      });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setSelectedPage('Home');
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }} onClick={() => handleNavClick(item)}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <div
      style={{
        backgroundImage: `url('https://www.google.com/url?sa=i&url=https%3A%2F%2Ftimesofindia.indiatimes.com%2Fbusiness%2Ffaqs%2Faadhar-faqs%2Fhow-to-download-aadhar-card-online%2Farticleshow%2F61763653.cms&psig=AOvVaw3ytO02T47giA426Z94muQW&ust=1730292247182000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCJDTxJHPs4kDFQAAAAAdAAAAABAE')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh',
        width: '100vw',
      }}
    >
      <Box sx={{ display: 'flex', bgcolor: 'rgba(255, 255, 255, 0.8)' }}>
        <CssBaseline />
        <AppBar component="nav">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}>
              Unique Identification Authority of India
            </Typography>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              {navItems.map((item) => (
                <Button key={item} sx={{ color: '#fff' }} onClick={() => handleNavClick(item)}>
                  {item}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </AppBar>
        <nav>
          <Drawer
            container={container}
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
          >
            {drawer}
          </Drawer>
        </nav>
        <Box component="main" sx={{ p: 3 }}>
          <Toolbar />
          {selectedPage === 'Home' && (
  
  <div>
     
  <h1 style={{ textAlign: 'center' }}>Welcome to the Unique Identification Authority of India</h1>

    <div>
      <center>
        <p>Aadhaar, as we all know, is a 12-digit unique number issued by the Unique Identification Authority of India to every resident of the country. It was initiated in the year 2009 with the intent to provide universal identity to every individual, after taking the user’s biometric details like iris scan and fingerprints, and demographic information, such as birth date and address. </p>
        <p>The UIDAI is tasked with the responsibility of managing Aadhaar numbers, as well as developing, and setting up the necessary infrastructure for issuing Aadhaar cards. In this article, we will look into everything there is to Aadhaar and understand the main objective behind its introduction.</p>
        <p>
          The Aadhaar program in India provides a 12-digit unique identity for every individual,
          including children and infants, ensuring that identification is possible for every resident
          Indian. By establishing the uniqueness of each individual through demographic and biometric
          information, Aadhaar creates a comprehensive identity infrastructure. This service is
          voluntary, allowing residents to participate regardless of their existing documentation.
        </p> 
        <p> Each individual is assigned a single unique Aadhaar ID number, which can be used across various
          identity-based applications, such as ration cards and passports. The Unique Identification
          Authority of India (UIDAI) facilitates identity authentication by offering simple Yes/No
          answers to any queries regarding an individual's identity, enhancing efficiency in various
          services.
        </p>  
        <Button variant="contained" sx={{ backgroundColor: 'blue', color: 'white' }}>
          Government of India
        </Button>
      </center>
    </div>
  </div>
)}

          {selectedPage === 'About' && (
            <Typography>
              <h1>About Us</h1>
              <p>The Unique Identification Authority of India (UIDAI) is a statutory authority and a government department, established on 12 July 2016 by the Government of India under the jurisdiction of the Ministry of Electronics and Information Technology, following the provisions of the Aadhaar Act 2016.

The UIDAI is mandated to assign a 12-digit unique identification (UID) number (termed "Aadhaar") to all the residents of India. The implementation of the UID scheme entails the generation and assignment of UIDs to residents; defining mechanisms and processes for interlinking UIDs with partner databases; operation and management of all stages of the UID life cycle; framing policies and procedures for updating mechanism and defining usage and applicability of UIDs for delivery of various services, among others.The number is linked to the resident's basic demographic and biometric information such as a photograph, ten fingerprints, and two iris scans, which are stored in a centralised database.

The UIDAI was initially set up by the Government of India in January 2009, as an attached office under the aegis of the Planning Commission via a notification in the Gazette of India. According to the notification, the UIDAI was given the responsibility to lay down plans and policies to implement the UID scheme, to own and operate the UID database, and to be responsible for its updating and maintenance on an ongoing basis.

The UIDAI data centre is located at the Industrial Model Township (IMT), Manesar, which was inaugurated by the then Chief Minister of Haryana Bhupinder Singh Hooda on 7 January 2013.Aadhaar data is kept in about 7,000 servers in Bengaluru and Manesar.</p>
            </Typography>
          )}
          {selectedPage === 'Contact' && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxWidth: 400, mx: 'auto', mt: 5 }}>
              <Typography variant="h4" align="center">Contact Details</Typography>
              <TextField label="Name" name="name" value={formData.name} onChange={handleChange} required />
              <TextField label="Place" name="place" value={formData.place} onChange={handleChange} required />
              <TextField label="Contact Number" name="contactNumber" value={formData.contactNumber} onChange={handleChange} required />
              <TextField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
              <TextField label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} InputLabelProps={{ shrink: true }} required />
              <TextField label="Aadhar Number" name="aadharNumber" value={formData.aadharNumber} onChange={handleChange} inputProps={{ maxLength: 12 }} required />
              <Button variant="contained" color="primary" onClick={handleSave}>Save</Button>
            </Box>
          )}
        </Box>
      </Box>
    </div>
  );
};

Assignment3.propTypes = {
  window: PropTypes.func,
};

export default Assignment3;