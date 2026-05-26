import React from "react";
import {
  Grid,
  TextField,
  Button,
  Box,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  price: Yup.string().required("price is required"),
});

const TokenPrice: React.FC = () => {
  const formik = useFormik({
    initialValues: {
      price: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Submitted values:", values);
      alert("Settings saved!");
    },
  });

  const getField = (
    name: keyof typeof formik.values,
    label: string,
    xs = 12,
    sm = 6
  ) => (
    <Grid item xs={xs} sm={sm}>
      <TextField
        fullWidth
        label={label}
        name={name}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched[name] && Boolean(formik.errors[name])}
        helperText={formik.touched[name] && formik.errors[name]}
      />
    </Grid>
  );

  return (


      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2}>
          {getField("price", "Token Price In (USDT)")}

        </Grid>

        <Box mt={4}>
          <Button type="submit" variant="contained" color="primary">
            Update
          </Button>
        </Box>
      </form>

  );
};

export default TokenPrice;
