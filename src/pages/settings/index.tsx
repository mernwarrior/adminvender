'use client'

import React, { useState } from 'react'
import { Paper, Typography, Tabs, Tab } from '@mui/material'

// import HomeHost from './Components/HomeHost'
import HomeEntrant from './Components/HomeEntrant'
import GoogleAuthSection from './Components/googleAuthenticator'
import HomeHost from './Components/homeHot'
import AboutPage from './Components/about'
import Faq from './Components/Faq'
import FeatureSettings from './Components/features'
import HomePricing from './Components/price'
import GeneralSettings from './Components/GeneralSettings'
import TermsPage from './Components/Term'
import PrivacyPage from './Components/privacy'
import SmtpSettingsPage from './Components/smtp'

export default function Setting() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <Paper sx={{ width: '100%', p: 4, borderRadius: 3 }}>
      <Typography variant='h5' mb={3}>
        Settings
      </Typography>

      <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)}>
        <Tab label='Home(host)' />
        <Tab label='Home(Entrant)' />

        <Tab label='FAQ' />
        <Tab label='Feature Page' />

      
        <Tab label='Price Page' />
        {/* <Tab label='About' /> */}

        <Tab label='Term Page' />
        <Tab label='Privacy Page' />
        <Tab label='General Settings' />
        <Tab label='Google Authenticator' />
            <Tab label='SMTP Settings' />
      </Tabs>

      {activeTab === 0 && <HomeHost />}
      {activeTab === 1 && <HomeEntrant />}
      {activeTab === 2 && <Faq />}
      {activeTab === 3 && <FeatureSettings />}
      {activeTab === 4 && <HomePricing />}
      {/* {activeTab === 5 && <AboutPage />} */}
      {activeTab === 5 && <TermsPage />}
      {activeTab === 6 && <PrivacyPage />}
      {activeTab === 7 && <GeneralSettings />}
      {activeTab === 8 && <GoogleAuthSection />}
      {activeTab === 9 && <SmtpSettingsPage />}
      
    </Paper>
  )
}