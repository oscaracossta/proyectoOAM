import { Container, Typography, Button, Box } from '@mui/material'

const Login = () => {
  return (
    <Container maxWidth="md">
      {/* Typography con diferentes variantes y colores */}
      <Typography variant="h1" color="primary">
        Página de Login de Óscar Acosta
      </Typography>
      
      <Box sx={{ my: 2 }}>
        <Typography variant="h2" color="secondary">
          Actividad 1, UT2
        </Typography>
        <Typography variant="h3" color="text.primary">
          2ºA DAM - DAD
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
        subtítulo con variant subtitle1
        </Typography>
        <Typography variant="body1" color="success.main">
        texto body1 con color success
        </Typography>
        <Typography variant="caption" color="error.main">
        texto caption con color error
        </Typography>
      </Box>

      {/* Botones de diferentes tipos y colores */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', my: 2 }}>
        {/* Botones contained */}
        <Button variant="contained" color="primary">
          Primary Contained
        </Button>
        <Button variant="contained" color="secondary">
          Secondary Contained
        </Button>
        <Button variant="contained" color="error">
          Error Contained
        </Button>
        <Button variant="contained" color="success">
          Success Contained
        </Button>
        <Button variant="contained" color="warning">
          Warning Contained
        </Button>
        <Button variant="contained" color="info">
          Info Contained
        </Button>

        {/* Botones outlined */}
        <Button variant="outlined" color="primary">
          Primary Outlined
        </Button>
        <Button variant="outlined" color="secondary">
          Secondary Outlined
        </Button>
        <Button variant="outlined" color="error">
          Error Outlined
        </Button>

        {/* Botones text */}
        <Button variant="text" color="primary">
          Primary Text
        </Button>
        <Button variant="text" color="secondary">
          Secondary Text
        </Button>
        <Button variant="text" color="success">
          Success Text
        </Button>
      </Box>
    </Container>
  )
}

export default Login