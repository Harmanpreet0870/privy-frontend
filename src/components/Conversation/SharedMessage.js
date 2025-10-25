import { Box, Grid, Stack, Tab,Tabs } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { IconButton, Typography } from "@mui/material";
import { ArrowLeft, X } from "phosphor-react";
import React from "react";
import { useDispatch } from "react-redux";

import { toggleSidebar, updateSidebarType } from "../../redux/slices/app";
import { faker } from "@faker-js/faker";

const SharedMessage = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ width: 330, height: "100vh" }}>
      <Stack sx={{ height: "100%" }}>
        <Box
          sx={{
            boxShadow: "0px 0px 2px rgba(0, 0, 0, 0.25)",
            width: "100%",
            backgroundColor:
              theme.palette.mode === "light"
                ? "#fff"
                : theme.palette.background.default,
          }}
        >
          <Stack
            sx={{ height: "100%", p: 2 }}
            direction="row"
            alignItems="center"
          >
            <IconButton
              onClick={() => {
                dispatch(updateSidebarType({ type: "CONTACTS" })); // 👈 set sidebar type
              }}
            >
              <ArrowLeft size={24} />
            </IconButton>
            <Typography variant="subtitle1">Shared Messages</Typography>
          </Stack>
        </Box>
        <Tabs sx={{ mt: 1 }} value={value} onChange={handleChange} centered>
          <Tab label="Media" />
          <Tab label="Links" />
          <Tab label="Docs" />
        </Tabs>
        <Stack
          sx={{
            height: "100%",
            flexGrow: 1,
            overflowY: "scroll",
            position: "relative",
          }}
          p={3}
          spacing={3}
        >
        {(()=>{
          switch (value) {
            case 0:
             return <Grid container spacing={2}>
              {
              [0,1,2,3,4,5,6].map((el) => {
                return <Grid item xs={4}>
                    <img src={faker.image.avatar()} alt="avatar" height={85} width={75}/>
                  </Grid>
              })
            }
              </Grid>
            case 1:
              return <Typography variant="body2">No links shared yet</Typography>;
            case 2:
              return <Typography variant="body2">No docs shared yet</Typography>;
            default:
              return null;
          }
        })()}  


        </Stack>
      </Stack>
    </Box>
  );
};

export default SharedMessage;
