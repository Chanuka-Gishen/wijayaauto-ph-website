import "./App.css";
import { Box, Container, LinearProgress, Typography } from "@mui/material";

function App() {
  return (
    <Container>
      <Box
        sx={{
          maxWidth: 480,
          mx: "auto",
          display: "flex",
          minHeight: "100vh",
          textAlign: "center",
          alignItems: "center",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: "bold" }}
        >
          Site Under Refactoring
        </Typography>

        <Typography variant="body1">
          We're currently working hard to improve this website. Our team is
          implementing exciting new features and enhancements.
        </Typography>

        <Box
          component="img"
          src="/dev.svg"
          sx={{
            mx: "auto",
            height: 260,
            my: { xs: 5, sm: 10 },
          }}
        />
        <Typography variant="body1" paragraph>
          Please check back soon. We appreciate your patience!
        </Typography>

        <Box sx={{ width: "100%" }}>
          <LinearProgress />
        </Box>

        <Typography variant="caption" display="block" sx={{ mt: 3 }}>
          Estimated completion: Soon
        </Typography>
        <Typography variant="caption" display="block" sx={{ mt: 3 }}>
          Copyright © {new Date().getFullYear()}, 360 Tech. All rights
          reserved.
        </Typography>
        {/* <link href="www.360techerp.com">Site By 360 Tech</link> */}
      </Box>
    </Container>
  );
}

export default App;
