import { Button, Container, Typography } from "@mui/material";

function App() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Spotify Analytics Dashboard
      </Typography>

      <Button variant="contained">Test MUI Button</Button>
    </Container>
  );
}

export default App;
