"use client";
import React, { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Box, Card, Center, Container, Flex, Text } from "@mantine/core";
import Fireworks from "react-canvas-confetti/dist/presets/fireworks";
import Image from "next/image";

import logo from "../../../../public/skillsome-logo.svg";
import flin from "../../../../public/flinn-animated-new.gif";

function PasswordLayoutComponent({ children }: Readonly<{ children: React.ReactNode }>) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setHidden(true);
    }, 7000);
  }, []);

  return (
    <div className="login-wrapper">
      {/* Skillsome Logo (top) */}
      <Fade delay={500} direction="up">
        <div style={{ padding: "20px", textAlign: "center" }}>
          <Image
            src={logo}
            alt="Skillsome logo"
            width={200}
            height={100}
            style={{ objectFit: "contain" }}
          />
        </div>
      </Fade>

      {/* Main Content */}
      <Container size={"xxl"} className="login-wrapper-animation">
        <Flex pt={100} gap={30} wrap={"wrap"} style={{justifyContent:"center"}}>
          {/* RIGHT SIDE */}
          <Box className="center-flex login-left-section">
            <Fade delay={2000} direction="right">
              <Image
                src={flin}
                alt="Skillsome logo"
                width={450}
                height={300}
                className="flin-image"
              />
            </Fade>

            {/* This Box wraps the two Fades below */}
            <Box pos="relative">
              <Box display={hidden ? "none" : "block"}>
                <Fade delay={4000} direction="up">
                  <Box>
                    <Text
                      component="h4"
                      className="onboarding-heading onboarding-arrow"
                      fz={16}
                      fw={600}
                      ta="center"
                      w="100%"
                      px={24}
                      py={20}
                      miw={375}
                    >
                      👋 Hi there! I’m here to guide you on a fun journey of learning with your
                      child.Let’s make growing skills exciting!
                    </Text>
                  </Box>
                </Fade>
              </Box>

              <Fade delay={8000} direction="left">
                <Box className="onboarding-heading-container">
                  {/* <Text component="h4" fz={16} fw={500} ta="center">
                    Just enter a strong password and we'll be good to go.
                  </Text> */}
                  <Text
                    component="h4"
                    className={`onboarding-heading onboarding-arrow`}
                    fz={18}
                    fw={600}
                    ta="center"
                    w="100%"
                    px={24}
                    py={20}
                    miw={375}
                  >
                    Just enter a strong password and we'll be good to go.
                  </Text>
                </Box>
              </Fade>
            </Box>
          </Box>
          <Fade delay={8000} direction="right">
            <Card
              style={{ width: "470px", zIndex: 10 }}
              className="create-password-card"
              shadow="var(--box-shadow)"
              padding="var(--padding-xxl)"
              radius="var(--radius-xl)"
              styles={{
                root: { border: "1px solid var(--active-color)" },
              }}
            >
              {children}
            </Card>
          </Fade>
        </Flex>
      </Container>
    </div>
  );
}

export default PasswordLayoutComponent;
