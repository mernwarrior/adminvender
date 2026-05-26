// src/pages/orders/[id].tsx

import React from 'react'
import { useRouter } from 'next/router'

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Chip,
  CircularProgress
} from '@mui/material'

import moment from 'moment'

import { useFetchOrderById } from 'src/service/OrderService'

const OrderDetails = () => {
  const router = useRouter()

  const { id } = router.query

  const { data, isLoading } =
    useFetchOrderById(id as string)

  if (isLoading) {
    return (
      <Box
        display='flex'
        justifyContent='center'
        mt={10}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (!data) {
    return (
      <Typography>
        Order not found
      </Typography>
    )
  }

  return (
    <Box p={4}>
      <Typography
        variant='h4'
        mb={3}
      >
        Order Details
      </Typography>

      <Card>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant='h6'>
                Customer Info
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Typography>
                <strong>Name:</strong>{' '}
                {data.firstName}{' '}
                {data.lastName}
              </Typography>

              <Typography>
                <strong>Mobile:</strong>{' '}
                {data.mobile}
              </Typography>

              <Typography>
                <strong>City:</strong>{' '}
                {data.city}
              </Typography>

              <Typography>
                <strong>Address:</strong>{' '}
                {data.address}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant='h6'>
                Order Info
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Typography>
                <strong>Order ID:</strong>{' '}
                {data._id}
              </Typography>

              <Typography>
                <strong>Date:</strong>{' '}
                {moment(
                  data.createdAt
                ).format(
                  'DD MMM YYYY hh:mm A'
                )}
              </Typography>

              <Typography>
                <strong>Total:</strong> ₹
                {data.grandTotal}
              </Typography>

              <Box mt={1}>
                <Chip
                  label={
                    data.orderStatus
                  }
                  color={
                    data.orderStatus ===
                    'Delivered'
                      ? 'success'
                      : data.orderStatus ===
                        'Cancelled'
                      ? 'error'
                      : data.orderStatus ===
                        'Shipped'
                      ? 'primary'
                      : 'warning'
                  }
                />
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Typography variant='h6'>
                Items
              </Typography>

              <Divider sx={{ mb: 2 }} />

              {data.items?.map(
                (
                  item: any,
                  index: number
                ) => (
                  <Card
                    key={index}
                    sx={{ mb: 2 }}
                  >
                    <CardContent>
                      <Typography>
                        <strong>
                          Product:
                        </strong>{' '}
                        {item.title}
                      </Typography>

                      <Typography>
                        <strong>
                          Quantity:
                        </strong>{' '}
                        {item.quantity}
                      </Typography>

                      <Typography>
                        <strong>
                          Price:
                        </strong>{' '}
                        ₹{item.price}
                      </Typography>

                      <Typography>
                        <strong>
                          Total:
                        </strong>{' '}
                        ₹
                        {item.price *
                          item.quantity}
                      </Typography>
                    </CardContent>
                  </Card>
                )
              )}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}

export default OrderDetails