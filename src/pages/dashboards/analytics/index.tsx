import React, { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Grid,
  Typography,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
  Avatar,
  Chip,
  Paper
} from '@mui/material'
import { useFetchDashboardData } from 'src/service/dashboardService'
import { useFetchCustomerList } from 'src/service/customerService'
import CardStatisticsHorizontal from 'src/views/ui/cards/statistics/CardStatisticsHorizontal'
import { ThemeColor } from 'src/@core/layouts/types'
import { CardStatsHorizontalProps } from 'src/@core/components/card-statistics/types'

type Customer = {
  id?: string | number
  _id?: string
  name?: string
  firstName?: string
  lastName?: string
  email?: string
  avatar?: string | null
  status?: string
  role?: string
  createdAt?: string
}
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { CustomerApiParams } from 'src/types/customerType'
import { BASE_URL } from 'src/configs/axios.config'
import { DataTable } from 'src/components/Table'
import moment from 'moment'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

type RangeKey = '7d' | '30d' | '90d'

const getInitials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '')
    .join('')

/** Deterministic avatar background from name */
const avatarColors = ['#185FA5', '#2e7d32', '#c62828', '#6a1b9a', '#e65100', '#00695c']
const getAvatarColor = (name: string) =>
  avatarColors[name.charCodeAt(0) % avatarColors.length]

const RaffalsDashboard = () => {
  const { data, isLoading, refetch } = useFetchDashboardData()


  const [range, setRange] = useState<RangeKey>('7d')
  // Existing (table ke liye - rehne do as is)
  const customerParams: CustomerApiParams = { page: 1, limit: 10, keyword: '' }
  const { data: customerData, isLoading: isCustomerLoading } = useFetchCustomerList(customerParams)

  // ── Add this: chart ke liye separate call ──
  const chartParams: CustomerApiParams = { page: 1, limit: 1000, keyword: '' }
  const { data: chartCustomerData } = useFetchCustomerList(chartParams)
  useEffect(() => {
    refetch()
  }, [refetch])

  const userGrowthChartData = useMemo(() => {
    const customers = (chartCustomerData?.data ?? chartCustomerData ?? []) as Customer[]

    const monthCountMap: Record<string, number> = {}

    customers.forEach((c: Customer) => {
      if (c.createdAt) {
        const monthLabel = moment(c.createdAt).format('MMM YY')
        monthCountMap[monthLabel] = (monthCountMap[monthLabel] ?? 0) + 1
      }
    })

    const sortedEntries = Object.entries(monthCountMap).sort(([a], [b]) =>
      moment(a, 'MMM YY').valueOf() - moment(b, 'MMM YY').valueOf()
    )

    if (sortedEntries.length === 0) {
      return {
        labels: ['No Data'],
        datasets: [{
          label: 'Users',
          data: [0],
          borderColor: '#00c853',
          backgroundColor: 'rgba(0, 200, 83, 0.1)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 3
        }]
      }
    }

    let cumulative = 0
    const cumulativeValues = sortedEntries.map(([, count]) => {
      cumulative += count
      return cumulative
    })

    return {
      labels: sortedEntries.map(([label]) => label),
      datasets: [{
        label: 'Total Users',
        data: cumulativeValues,
        borderColor: '#00c853',
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 3,
        pointBackgroundColor: '#00c853'
      }]
    }
  }, [chartCustomerData])

  const recentCustomers: Customer[] = useMemo(() => {
    return (customerData?.data ?? customerData ?? []) as Customer[]
  }, [customerData])

  const dashboardCards: CardStatsHorizontalProps[] = useMemo(() => {
    const placeholder = '...'

    return [
      {
        title: 'Active Raffles',
        stats: isLoading ? placeholder : String(data?.raffles.active ?? 0),
        icon: 'tabler:ticket',
        avatarColor: 'primary' as ThemeColor
      },
      {
        title: 'Pending Raffles',
        stats: isLoading ? placeholder : String(data?.raffles.pendingApproval ?? 0),
        icon: 'tabler:clock-hour-4',
        avatarColor: 'warning' as ThemeColor
      },
      {
        title: 'Active Users',
        stats: isLoading ? placeholder : String(data?.users.active ?? 0),
        icon: 'tabler:users',
        avatarColor: 'success' as ThemeColor
      },
      {
        title: 'Sales Volume',
        stats: isLoading ? placeholder : `${(data?.sales.volume ?? 0).toFixed(2)}`,
        icon: 'tabler:trending-up',
        avatarColor: 'info' as ThemeColor
      },
      {
        title: 'Total Orders',
        stats: isLoading ? placeholder : String(data?.sales.totalOrders ?? 0),
        icon: 'tabler:shopping-cart',
        avatarColor: 'secondary' as ThemeColor
      },
      {
        title: 'Escrow Locked Balance',
        stats: isLoading ? placeholder : `${(data?.escrow.locked.balance ?? 0).toFixed(2)}`,
        icon: 'tabler:lock',
        avatarColor: 'error' as ThemeColor
      },
      {
        title: 'Gross Amount Balance',
        stats: isLoading ? placeholder : `${(data?.escrow.locked.grossAmount ?? 0).toFixed(2)}`,
        icon: 'tabler:cash',
        avatarColor: 'primary' as ThemeColor
      },
      {
        title: 'Escrow Released',
        stats: isLoading ? placeholder : `${(data?.escrow.released.balance ?? 0).toFixed(2)}`,
        icon: 'tabler:lock-open',
        avatarColor: 'success' as ThemeColor
      }
    ]
  }, [data, isLoading])

  // Sales chart
  const salesChartData = useMemo(() => {
    const volumeHistory = data?.sales?.volumeHistory

    // ── If API returns real history, use it ──
    if (volumeHistory && volumeHistory.length > 0) {
      const sliceMap: Record<RangeKey, number> = { '7d': 7, '30d': 30, '90d': 90 }
      const sliced = volumeHistory.slice(-sliceMap[range])
      return {
        labels: sliced.map((h: any) => h.date ?? h._id ?? h.label),
        datasets: [{
          label: 'Sales Volume',
          data: sliced.map((h: any) => h.amount ?? h.total ?? h.value ?? 0),
          borderColor: '#185FA5',
          backgroundColor: 'rgba(24, 95, 165, 0.08)',
          borderWidth: 2,
          pointRadius: range === '90d' ? 0 : 3,
          pointHoverRadius: 5,
          pointBackgroundColor: '#185FA5',
          tension: 0.4,
          fill: true
        }]
      }
    }



    // ── Fallback: generate demo trend ending at current volume ──
    const totalVolume = data?.sales?.volume ?? 0
    const sliceMap: Record<RangeKey, number> = { '7d': 7, '30d': 30, '90d': 90 }
    const count = sliceMap[range]

    const labels: string[] = []
    const values: number[] = []

    for (let i = count - 1; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      labels.push(d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }))
      // Simulate a gradual curve ending at totalVolume
      const progress = (count - i) / count
      values.push(Math.round(totalVolume * progress * (0.8 + Math.random() * 0.4)))
    }
    // Force last value to match actual total
    values[values.length - 1] = totalVolume

    return {
      labels,
      datasets: [{
        label: 'Sales Volume',
        data: values,
        borderColor: '#185FA5',
        backgroundColor: 'rgba(24, 95, 165, 0.08)',
        borderWidth: 2,
        pointRadius: range === '90d' ? 0 : 3,
        pointHoverRadius: 5,
        pointBackgroundColor: '#185FA5',
        tension: 0.4,
        fill: true
      }]
    }
  }, [data, range])

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: { label: ctx => ` $${(ctx.parsed.y as number).toFixed(2)}` }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: '#888780',
          font: { size: 11 },
          maxTicksLimit: range === '7d' ? 7 : range === '30d' ? 10 : 12,
          maxRotation: 0
        }
      },
      y: {
        grid: { color: 'rgba(136,135,128,0.12)' },
        ticks: {
          color: '#888780',
          font: { size: 11 },
          callback: value => `$${Number(value).toFixed(0)}`
        }
      }
    }
  }

  const percentageChange = useMemo(() => {
    const history = (data?.sales?.volumeHistory ?? []).map((h: any) => ({
      date: h.date ?? h._id ?? h.label,
      amount: h.amount ?? h.total ?? h.value ?? 0
    }))
    const sliceMap: Record<RangeKey, number> = { '7d': 7, '30d': 30, '90d': 90 }
    const sliced = history.slice(-sliceMap[range])
    if (sliced.length < 2) return null
    const first = sliced[0].amount
    const last = sliced[sliced.length - 1].amount
    if (first === 0) return null
    return (((last - first) / first) * 100).toFixed(1)
  }, [data, range])

  const isPositive = percentageChange !== null && parseFloat(percentageChange) >= 0

  // Shared card styles
  const cardSx = {
    background: 'background.paper',
    borderRadius: 2,
    p: 3,
    border: '1px solid',
    borderColor: 'divider',
    height: '100%',
    display: 'flex',
    flexDirection: 'column' as const
  }

  return (
    <Box sx={{ p: { xs: 2, sm: 4 } }}>
      <Typography variant='h4' fontWeight='bold' mb={4}>
        Dashboard
      </Typography>

      {/* ── Stat Cards ── */}
      <Grid item xs={12}>
        <CardStatisticsHorizontal data={dashboardCards} />
      </Grid>

      {/* ── Sales Chart + Customer List (50/50) ── */}
      <Grid container spacing={4} sx={{ mt: 0 }}>

        {/* Left: Sales Volume Chart */}
        <Grid item xs={12} md={6}>
          <Box sx={cardSx}>
            {/* Header row */}
            <Box
              sx={{
                display: 'flex',
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
                mb: 3
              }}
            >
              <Box>
                <Typography variant='subtitle2' color='text.secondary' mb={0.5}>
                  Sales Volume
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
                  {isLoading ? (
                    <Skeleton width={120} height={36} />
                  ) : (
                    <>
                      <Typography variant='h5' fontWeight={500}>
                        ${(data?.sales.volume ?? 0).toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        })}
                      </Typography>
                      {percentageChange !== null && (
                        <Box
                          component='span'
                          sx={{
                            fontSize: 12,
                            fontWeight: 500,
                            px: 1,
                            py: 0.3,
                            borderRadius: 1,
                            bgcolor: isPositive ? 'success.light' : 'error.light',
                            color: isPositive ? 'success.dark' : 'error.dark'
                          }}
                        >
                          {isPositive ? '+' : ''}{percentageChange}%
                        </Box>
                      )}
                    </>
                  )}
                </Box>
              </Box>

              <ToggleButtonGroup
                value={range}
                exclusive
                onChange={(_, val) => val && setRange(val as RangeKey)}
                size='small'
              >
                <ToggleButton value='7d'>7D</ToggleButton>
                <ToggleButton value='30d'>30D</ToggleButton>
                <ToggleButton value='90d'>90D</ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* Chart */}
            <Box sx={{ height: 260, flex: 1 }}>
              {isLoading ? (
                <Skeleton variant='rectangular' height={260} sx={{ borderRadius: 1 }} />
              ) : (
                <Line data={salesChartData} options={chartOptions} />
              )}
            </Box>
          </Box>
        </Grid>


        {/* Right: User Growth Dynamic */}
        <Grid item xs={12} md={6}>
          <Box sx={cardSx}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
              <Typography variant='subtitle2' color='text.secondary'>
                User Growth
              </Typography>
            </Box>

            <Box sx={{ height: 260 }}>
              {isCustomerLoading ? (
                <Skeleton variant='rectangular' height={260} sx={{ borderRadius: 1 }} />
              ) : (
                <Line
                  data={userGrowthChartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: { duration: 1500, easing: 'easeInOutQuart' },
                    plugins: { legend: { display: false } },
                    scales: {
                      x: { grid: { display: false }, ticks: { color: '#888780', font: { size: 11 } } },
                      y: {
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { color: '#888780', font: { size: 11 }, stepSize: 1 }
                      }
                    }
                  }}
                />
              )}
            </Box>
          </Box>
        </Grid>


        {/* Full: Recent Customers */}
      </Grid>
      <Grid item xs={12} sx={{ mt: 4 }}>
        <Paper sx={{ p: 3, borderRadius: 3 }}>

          {/* Header */}
          <Box mb={2}>
            <Typography variant="h6" fontWeight={600}>
              Customers List
            </Typography>
          </Box>

          {/* Table */}
          <DataTable
            columns={[
              {
                id: "name",
                label: "Name",
                render: (row: Customer) => (
                  <Box display="flex" alignItems="center" gap={1.5}>
                    <Avatar
                      src={
                        row.avatar
                          ? `${BASE_URL}/${row.avatar}`
                          : undefined
                      }
                      sx={{
                        width: 32,
                        height: 32,
                        fontSize: 12,
                        bgcolor: getAvatarColor(row.firstName as string),
                      }}
                    >
                      {getInitials(`${row.firstName ?? ""} ${row.lastName ?? ""}`)}
                    </Avatar>

                    <Typography variant="body2">
                      {row.firstName} {row.lastName ?? ""}
                    </Typography>
                  </Box>
                ),
              },
              {
                id: "email",
                label: "Email",
              },
              {
                id: "role",
                label: "Role",
                render: (row: Customer) => (
                  <Chip
                    label={row.role}
                    size="small"
                    variant="outlined"
                    sx={{ textTransform: "capitalize" }}
                  />
                ),
              },
              {
                id: "createdAt",
                label: "Date",
                render: (row) => (
                  <div style={{ width: "160px" }}>
                    {moment(row.createdAt).format("DD MMM YYYY, hh:mm A")}
                  </div>
                ),
              },
              {
                id: "status",
                label: "Status",
                render: (row: Customer) => (
                  <Chip
                    label={row.status}
                    size="small"
                    color={
                      row.status === "active"
                        ? "success"
                        : row.status === "pending"
                          ? "warning"
                          : "default"
                    }
                    sx={{ textTransform: "capitalize" }}
                  />
                ),
              },
            ]}
            rows={recentCustomers || []}
            loading={isCustomerLoading}
            page={0}
            rowsPerPage={10}
            totalCount={customerData?.totalCount || 0}
            onPageChange={() => { }}
            onRowsPerPageChange={() => { }}
            hidePagination={true}
          />
        </Paper>
      </Grid>
    </Box>
  )
}

export default RaffalsDashboard