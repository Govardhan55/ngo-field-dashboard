import {
  Button,
  Container,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";

function LoginPage() {
  return (
    <Container size="xs">

      <Stack
        justify="center"
        h="100vh"
      >

        <Title ta="center">
          Login
        </Title>

        <TextInput
          label="Email"
          placeholder="Enter your email"
        />

        <PasswordInput
          label="Password"
          placeholder="Enter password"
        />

        <Button size="md">
          Login
        </Button>

      </Stack>

    </Container>
  );
}

export default LoginPage;