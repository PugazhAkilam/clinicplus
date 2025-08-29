import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{ backgroundColor: "#f8f9fa", fontFamily: "Poppins, sans-serif" }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 900,
          borderRadius: 4,
          overflow: "hidden",
          display: "flex",
          width: "100%",
        }}
      >
        <Grid container>
          {/* Left Side Image Section */}
          <Grid
            item
            md={6}
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(to bottom right, #0d6efd, #052c65)",
              p: 2,
            }}
          >
            <Box
              component="img"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtQDtmB6sdkHUGVqNHaXtSwaXgTrfH_ub5B68J1gIV83ymRabDZ_yyVjCiR6yX2vIznu8Ky4Dynp_Xj4nxrfW1_Iz_sGTHKQaZZCc9A_vNcA_2yJehpGNPRoGQ6rCm_YrR9d85UMWGsbwaWaU6J5nFddNmIgWluuPmUwAiHclpuXW4OJE-uv5QblCRdSmAg6J6MyTM3vWFHSsK164S07yWcdwNbt3htqq0px0bgcw8c6vA-P8Ia-VFmSQM3wWDwDo-VTGA-xKH9X4o"
              alt="Two medical professionals"
              sx={{ borderRadius: 3, maxWidth: "90%", height: "auto" }}
            />
          </Grid>

          {/* Right Side Form Section */}
          <Grid item xs={12} md={6} sx={{ p: 5 }}>
            <Box textAlign="center" mb={4}>
              <Typography variant="h4" fontWeight="bold" color="text.primary">
                Welcome Back
              </Typography>
              <Typography variant="body2" color="text.secondary">
                To Velora
              </Typography>
            </Box>

            <form>
              <TextField
                fullWidth
                margin="normal"
                label="Name"
                variant="outlined"
                placeholder="User Name"
              />

              <TextField
                fullWidth
                margin="normal"
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                variant="outlined"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <FormControlLabel
                control={<Checkbox />}
                label="Keep me signed in"
                sx={{ mt: 1 }}
              />

              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 2 }}
                type="submit"
                onClick={() => navigate('/admin')}
              >
                Login
              </Button>

              <Box textAlign="center" mt={3}>
                <Typography
                  variant="body2"
                  color="primary"
                  sx={{ cursor: "pointer", textDecoration: "none" }}
                
                >
                  <Button   onClick={() => navigate('/forgotpassword')}>
  Forgot your password?
                  </Button>
                
                </Typography>
              </Box>
            </form>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
