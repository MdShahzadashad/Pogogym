import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';

function Trainer() {
  return (
      <Box
      sx={{
          display: 'flex',
          flexWrap: 'wrap',           // Allows wrapping on smaller screens
          justifyContent: 'center',  // Centers the cards
          gap: 2,                     // Space between cards
          padding: 2,
        }}
    >
      {/* Card 1 */}
      <Card sx={{ flex: '1 1 45%', maxWidth: 650 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="300"
            image="../src/assets/gymtrainer.jpg"
            alt="Gym Trainer"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              GYM TRAINER
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Expert in body shaping and building confidence through proper diet and exercise.
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>

      {/* Card 2 */}
      <Card sx={{ flex: '1 1 45%', maxWidth: 650 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="300"
            image="../src/assets/yogatrainer.jpg"
            alt="Yoga Trainer"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              YOGA GURU
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Expert in yoga, promoting positivity and helping release negativity through breathwork and balance.
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      {/* Card 3 */}
      <Card sx={{ flex: '1 1 45%', maxWidth: 650, objectFit: 'contain' }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="300"
            image="../src/assets/powerliftertrainer.jpg"
            alt="Gym Trainer"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              GYM TRAINER
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Expert in body shaping and building confidence through proper diet and exercise.
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      {/* Card 4 */}
      <Card sx={{ flex: '1 1 45%', maxWidth: 650 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="300"
            image="../src/assets/acrobaticstrainer.jpg"
            alt="Gym Trainer"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              GYM TRAINER
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Expert in body shaping and building confidence through proper diet and exercise.
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </Box>
  );
}

export default Trainer;
