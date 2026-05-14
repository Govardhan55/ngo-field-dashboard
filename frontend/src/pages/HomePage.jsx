import {Button,Container,Stack,Text,Title,Grid,Card,Divider} from "@mantine/core";

import Navbar from "../components/Navbar";

function HomePage() {
  return (
    <div
      style={{
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
      }}
    >

      <Container size="lg">

        <Navbar />

        <Stack
          align="center"
          justify="center"
          h="70vh"
          gap="xl"
        >

          <Title
            order={1}
            ta="center"
            size="60px"
          >
            NGO Field Dashboard
          </Title>

          <Text
            size="xl"
            ta="center"
            maw={700}
          >
            Smart NGO data collection and reporting
            system with AI-powered insights,
            analytics, and centralized reporting.
          </Text>

          <Button
            size="xl"
            radius="md"
          >
            Get Started
          </Button>

        </Stack> 
       
        
          <Grid pb={80}>

<Grid.Col
  span={{
    base: 12,
    sm: 6,
    md: 4,
  }}
>
   <Card
  shadow="lg"
  padding="xl"
  radius="lg"
  withBorder
>

  <Title order={3}>
    Data Collection
  </Title>

  <Text
    mt="md"
    c="dimmed"
  >
    Field workers can submit beneficiary
    information and activity reports easily.
  </Text>

</Card>
  </Grid.Col>

 <Grid.Col
  span={{
    base: 12,
    sm: 6,
    md: 4,
  }}
>
    <Card shadow="md" padding="xl" radius="md">

      <Title order={3}>
        AI Insights
      </Title>

      <Text mt="md">
        Generate smart summaries and identify
        low engagement regions automatically.
      </Text>

    </Card>
  </Grid.Col>

  <Grid.Col
  span={{
    base: 12,
    sm: 6,
    md: 4,
  }}
>
    <Card shadow="md" padding="xl" radius="md">

      <Title order={3}>
        Central Dashboard
      </Title>

      <Text mt="md">
        View all NGO activities, reports,
        and analytics from one platform.
      </Text>

    </Card>
  </Grid.Col>
</Grid>
 <Divider my="xl" />

<Text
  ta="center"
  pb="lg"
  c="dimmed"
>
  © 2026 NGO Field Dashboard.
  All rights reserved.
</Text>
        

      </Container>

    </div>
  );
}

export default HomePage;