import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper
} from '@mui/material';
import { AttachMoney, CurrencyBitcoin, ShowChart } from '@mui/icons-material';

const CryptoDashboard = () => {
  const coins = [
    { name: 'Bitcoin', symbol: 'BTC', price: '$67,000', change: '+2.3%', icon: <CurrencyBitcoin /> },
    { name: 'Ethereum', symbol: 'ETH', price: '$3,800', change: '-1.2%', icon: <ShowChart /> },
    { name: 'USDT', symbol: 'USDT', price: '$1.00', change: '0.0%', icon: <AttachMoney /> }
  ];

  const transactions = [
    { id: 1, name: 'Bought BTC', amount: '-$1,000', time: '2 hrs ago' },
    { id: 2, name: 'Received ETH', amount: '+$500', time: '1 day ago' },
    { id: 3, name: 'Sold USDT', amount: '+$200', time: '3 days ago' }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Crypto Dashboard
      </Typography>

      {/* Balance Summary */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">Total Balance</Typography>
          <Typography variant="h4" fontWeight="bold">
            $12,300.00
          </Typography>
          <Typography color="text.secondary">Updated just now</Typography>
        </CardContent>
      </Card>

      {/* Coin Cards */}
      <Grid container spacing={2}>
        {coins.map((coin) => (
          <Grid item xs={12} sm={6} md={4} key={coin.symbol}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar>{coin.icon}</Avatar>
                  <Box>
                    <Typography variant="h6">{coin.name} ({coin.symbol})</Typography>
                    <Typography>{coin.price}</Typography>
                    <Typography
                      variant="caption"
                      color={coin.change.startsWith('+') ? 'green' : coin.change.startsWith('-') ? 'red' : 'text.secondary'}
                    >
                      {coin.change}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Transactions */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Recent Transactions
        </Typography>
        <Paper variant="outlined">
          <List>
            {transactions.map((tx) => (
              <div key={tx.id}>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar>
                      <AttachMoney />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={tx.name}
                    secondary={tx.time}
                  />
                  <Typography
                    color={tx.amount.startsWith('+') ? 'green' : 'red'}
                    fontWeight="bold"
                  >
                    {tx.amount}
                  </Typography>
                </ListItem>
                <Divider />
              </div>
            ))}
          </List>
        </Paper>
      </Box>
    </Box>
  );
};

export default CryptoDashboard;
