import { Button, Group, Title } from "@mantine/core";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <Group
      justify="space-between"
      p="md"
    >

      <Title order={3}>
        NGO Dashboard
      </Title>

      <Group>

        <Button variant="subtle" size="lg">
          Home
        </Button>

        <Button variant="subtle" size="lg">
          About
        </Button>

        <Button
           component={Link}
           to="/login"
           variant="subtle"
           size="xl"
        >
  Login
</Button>

      </Group>

    </Group>
  );
}

export default Navbar;