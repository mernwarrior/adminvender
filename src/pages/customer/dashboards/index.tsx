import React from 'react'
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
  Paper,
  CircularProgress
} from '@mui/material'
import { AttachMoney, CurrencyBitcoin, ShowChart } from '@mui/icons-material'
import themeConfig from 'src/configs/themeConfig'
import { useFetchDashboardData } from 'src/service/dashboardService'

const CryptoDashboard = () => {
  const { data, isLoading, isError } = useFetchDashboardData()

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    )
  }

  if (isError || !data) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <Typography color="error">Failed to load dashboard data.</Typography>
      </Box>
    )
  }

  const { totalBalance, coins, recentTransactions } = data

  return (
    <Box sx={{ p: { xs: 2, sm: 4 } }}>
      <Typography variant="h4" fontWeight="bold" mb={4}>
        {themeConfig.templateName}
      </Typography>

      {/* Total Balance */}
      <Card sx={{ mb: 4, p: 2, boxShadow: 3, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" color="text.secondary">
            Total Balance
          </Typography>
          <Typography variant="h3" fontWeight="bold" mt={1}>
            ${totalBalance?.toLocaleString() || '0.00'}
          </Typography>
          <Typography variant="body2" color="text.disabled">
            Updated just now
          </Typography>
        </CardContent>
      </Card>

      {/* Coin Cards */}
      <Grid container spacing={3}>
        {coins.map((coin) => (
          <Grid item xs={12} sm={6} md={4} key={coin.symbol}>
            <Card sx={{ p: 2, borderRadius: 3, boxShadow: 2 }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar sx={{ bgcolor: 'primary.main' }}>
                    {coin.symbol === 'BTC' ? <CurrencyBitcoin /> :
                     coin.symbol === 'ETH' ? <ShowChart /> :
                     <AttachMoney />}
                  </Avatar>
                  <Box>
                    <Typography variant="h6">{coin.name} ({coin.symbol})</Typography>
                    <Typography variant="body2" fontWeight="medium">{coin.price}</Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: coin.change.startsWith('+')
                          ? 'success.main'
                          : coin.change.startsWith('-')
                            ? 'error.main'
                            : 'text.secondary'
                      }}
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
      <Box mt={5}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Recent Transactions
        </Typography>
        <Paper variant="outlined" sx={{ borderRadius: 2 }}>
          <List>
            {recentTransactions.map((tx, index) => (
              <React.Fragment key={tx.id}>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: tx.amount.startsWith('+') ? 'success.light' : 'error.light' }}>
                      <AttachMoney />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText primary={tx.name} secondary={tx.time} />
                  <Typography
                    fontWeight="bold"
                    color={tx.amount.startsWith('+') ? 'success.main' : 'error.main'}
                  >
                    {tx.amount}
                  </Typography>
                </ListItem>
                {index < recentTransactions.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </Paper>
      </Box>
    </Box>
  )
}

export default CryptoDashboard
