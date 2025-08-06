import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';

function Details( {image, title, description}) {
  return (
    <Card sx={{ maxWidth: 445, margin: 2, display: 'flex',
     
      justifyContent: 'center', // Center the cards in the container
     }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="180"
          image={image}  
          alt="Gym"   
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}   
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {description}  
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        
      </CardActions>
    </Card>
  );
}



export default Details;
