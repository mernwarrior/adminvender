import React, { useState } from "react";
import {
  Grid,
  TextField,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import PhotoCamera from "@mui/icons-material/PhotoCamera";

const validationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  walletAddress: Yup.string().required("Wallet Address is required"),
  phone: Yup.string().required("Phone number is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  facebook: Yup.string().url("Invalid URL").required("Facebook link is required"),
  twitter: Yup.string().url("Invalid URL").required("Twitter link is required"),
  instagram: Yup.string().url("Invalid URL").required("Instagram link is required"),
  youtube: Yup.string().url("Invalid URL").required("YouTube link is required"),
});

const GlobalSettings: React.FC = () => {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [faviconPreview, setFaviconPreview] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      title: "",
      walletAddress: "",
      phone: "",
      email: "",
      facebook: "",
      twitter: "",
      instagram: "",
      youtube: "",
      logo: null,
      favicon: null,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Submitted values:", values);
      alert("Settings saved!");
    },
  });

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    fieldName: "logo" | "favicon"
  ) => {
    const file = event.currentTarget.files?.[0];
    if (file) {
      formik.setFieldValue(fieldName, file);
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        fieldName === "logo"
          ? setLogoPreview(result)
          : setFaviconPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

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
        value={formik.values[name] as string}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched[name] && Boolean(formik.errors[name])}
        helperText={formik.touched[name] && formik.errors[name]}
      />
    </Grid>
  );

  const renderImageUpload = (
    label: string,
    preview: string | null,
    field: "logo" | "favicon"
  ) => (
    <Grid item xs={12} sm={6}>
      <Typography variant="subtitle1" gutterBottom>
        {label}
      </Typography>

      <Button
        variant="outlined"
        component="label"
        startIcon={<PhotoCamera />}
        sx={{ textTransform: "none" }}
      >
        Upload {label}
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => handleImageChange(e, field)}
        />
      </Button>

      {preview && (
        <Box mt={2} display="flex" alignItems="center" gap={2}>
          <Typography variant="body2">Preview:</Typography>
          <img
            src={preview}
            alt={`${label} Preview`}
            style={{
              width: field === "favicon" ? 40 : 100,
              height: field === "favicon" ? 40 : "auto",
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
          />
        </Box>
      )}
    </Grid>
  );

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={2}>
        {/* Logo Upload */}
        {renderImageUpload("Website Logo", logoPreview, "logo")}

        {/* Favicon Upload */}
        {renderImageUpload("Favicon", faviconPreview, "favicon")}

        {/* Other Fields */}
        {getField("title", "Title")}
        {getField("walletAddress", "Wallet Address")}
        {getField("phone", "Phone Number")}
        {getField("email", "Email")}
        {getField("facebook", "Facebook Link")}
        {getField("twitter", "Twitter Link")}
        {getField("instagram", "Instagram Link")}
        {getField("youtube", "YouTube Link")}
      </Grid>

      <Box mt={4}>
        <Button type="submit" variant="contained" color="primary">
          Save Settings
        </Button>
      </Box>
    </form>
  );
};

export default GlobalSettings;
