import React, { useState } from "react";
import {
  Paper,
  Tabs,
  Tab,
  Typography,
  Divider,
  Box
} from "@mui/material";

import Cron from "./Components/Cron";
import GlobalSettings from "./Components/globalSettings";

// import GoogleAuthenticator from "./Components/googleAuthenticator";

import TokenPrice from "./Components/TokenPrice";
import TransactionLimit from "./Components/transactionLimit";
import Withdrawal from "./Components/withdrawal";

const SettingsTabs: React.FC = () => {
  const [tab, setTab] = useState(0);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const renderTabContent = () => {
    switch (tab) {
      case 0:
        return <GlobalSettings />;
      case 1:
        return <TokenPrice />;
      case 2:
        return <TransactionLimit />;
      case 3:
        return <Cron />;

      // case 4:
      //     return <GoogleAuthenticator />;

      case 5:
        return <Withdrawal />;
      default:
        return null;
    }
  };

  return (
    <Paper sx={{ width: "100%", p: 4, borderRadius: 3, boxShadow: 3 }}>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Settings
      </Typography>
      <Divider sx={{ mb: 3 }} />

      <Tabs
        value={tab}
        onChange={handleTabChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 3 }}
      >
        <Tab label="Global Setting" />
        <Tab label="Token Price" />
        <Tab label="Transaction Limit" />
        <Tab label="Cron" />
        <Tab label="Google Authenticator" />
        <Tab label="Withdrawal" />
      </Tabs>

      <Box mt={2}>
        {renderTabContent()}
      </Box>
    </Paper>
  );
};

export default SettingsTabs;
