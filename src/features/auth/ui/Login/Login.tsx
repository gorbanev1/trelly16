import { selectThemeMode } from "@/app/app-slice"
import { useAppSelector } from "@/common/hooks"
import { getTheme } from "@/common/theme"
import Button from "@mui/material/Button"
import Checkbox from "@mui/material/Checkbox"
import FormControl from "@mui/material/FormControl"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormGroup from "@mui/material/FormGroup"
import FormLabel from "@mui/material/FormLabel"
import Grid from "@mui/material/Grid2"
import TextField from "@mui/material/TextField"
import {useForm} from "react-hook-form"

export const Login = () => {
  const themeMode = useAppSelector(selectThemeMode)

  const theme = getTheme(themeMode)

  const {
    register,
    handleSubmit,
    reset,
    control,
      formState: {errors},
  } = useForm<LoginInputs>({
    defaultValues: {login: '', password: '', rememberMe: false},
  })

  type LoginInputs = {
    login: string,
    password: string
    rememberMe: boolean
  }

  return (
    <Grid container justifyContent={"center"}>
      <FormControl>
        <FormLabel>
          <p>
            Login and password are set in
            <a
              style={{ color: theme.palette.primary.main, marginLeft: "5px" }}
              href="https://apihub.it-incubator.io/ru"
              target="_blank"
              rel="noreferrer"
            >
              APIHub
            </a>
          </p>
          <p>APIHub → Trelly API → settings → Basic authentication</p>
        </FormLabel>
        <FormGroup>
          <TextField label="Login" margin="normal" {...register('login')}/>
          <TextField type="password" label="Password" margin="normal" {...register('password')} />
          <FormControlLabel label="Remember me" control={<Checkbox {...register('rememberMe')} />} />
          <Button type="submit" variant="contained" color="primary">
            Login
          </Button>
        </FormGroup>
      </FormControl>
    </Grid>
  )
}
