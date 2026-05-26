import React from "react";
import {
  Grid,
  TextField,
  Paper,
  Typography,
  Divider,
  Button,
  Box,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";

const walletFields = [
  { key: "affiliate", label: "Affiliate Wallet" },
  { key: "staking", label: "Staking Wallet" },
  { key: "royalty", label: "Royalty Wallet" },
  { key: "referral", label: "Referral Wallet" },
];

const formSchema = Yup.object().shape(
  walletFields.reduce((acc, wallet) => {
    acc[`${wallet.key}Tx`] = Yup.number().required("Required");
    acc[`${wallet.key}Amount`] = Yup.number().required("Required");
    
return acc;
  }, {} as Record<string, any>)
);

const createInitialValues = () =>
  walletFields.reduce((acc, wallet) => {
    acc[`${wallet.key}Tx`] = "";
    acc[`${wallet.key}Amount`] = "";
    
return acc;
  }, {} as Record<string, string>);

const FormSection = ({
  title,
  formik,
}: {
  title: string;
  formik: ReturnType<typeof useFormik<any>>;
}) => (
  <Paper sx={{ p: 4, borderRadius: 2, boxShadow: 3 }}>
    <Typography variant="h6" fontWeight="bold" mb={2}>
      {title}
    </Typography>
    <Divider sx={{ mb: 2 }} />

    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={2}>
        {walletFields.map((wallet) => (
          <React.Fragment key={wallet.key}>
            <Grid item xs={12}>
              <Typography variant="subtitle1" fontWeight="600" sx={{ mt: 2 }}>
                {wallet.label}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="No. of Transactions"
                name={`${wallet.key}Tx`}
                value={formik.values[`${wallet.key}Tx`] || ""}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={Boolean((formik.touched as any)[`${wallet.key}Tx`] && (formik.errors as any)[`${wallet.key}Tx`])}
                helperText={(formik.touched as any)[`${wallet.key}Tx`] && (formik.errors as any)[`${wallet.key}Tx`]}
              />

            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Amount"
                name={`${wallet.key}Amount`}
                value={(formik.values as any)[`${wallet.key}Amount`] || ""}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  Boolean(
                    (formik.touched as any)[`${wallet.key}Amount`] &&
                    (formik.errors as any)[`${wallet.key}Amount`]
                  )
                }
                helperText={
                  (formik.touched as any)[`${wallet.key}Amount`] &&
                  (formik.errors as any)[`${wallet.key}Amount`]
                }
              />

            </Grid>
          </React.Fragment>
        ))}
      </Grid>

      <Box mt={3}>
        <Button type="submit" variant="contained" fullWidth>
          Update
        </Button>
      </Box>
    </form>
  </Paper>
);


const Fome1 = () => {
  const formik = useFormik({
    initialValues: createInitialValues(),
    validationSchema: formSchema,
    onSubmit: (values) => {
      console.log("Withdrawal Transaction Limit:", values);
      alert("Withdrawal settings updated!");
    },
  });

  return <FormSection title="Withdrawal Transaction Limit" formik={formik} />;
};

const Fome2 = () => {
  const formik = useFormik({
    initialValues: createInitialValues(),
    validationSchema: formSchema,
    onSubmit: (values) => {
      console.log("Fund Transfer Limit:", values);
      alert("Fund transfer settings updated!");
    },
  });

  return <FormSection title="Fund Transfer Limit" formik={formik} />;
};

export default function TransactionLimit() {
  return (
    <Box p={2}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Fome1 />
        </Grid>
        <Grid item xs={12} md={6}>
          <Fome2 />
        </Grid>
      </Grid>
    </Box>
  );
}
