import { Box, Flex, Button, Spacer, Image, Text, Icon } from '@chakra-ui/react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCog, FaTrash } from 'react-icons/fa';
import { toaster } from './ui/toaster';
import LoginPopup from './LoginPopup';

export default function HeaderBar({ onBack, isPdfMode }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const navigate = useNavigate();

  const handleLoginClick = () => {
    setIsLoginOpen(prevState => !prevState);
  };

  const handleDeleteClick = async () => {
    if (!window.confirm('Clear your resume and start over? This cannot be undone.')) {
      return;
    }
    try {
      const response = await fetch('http://localhost:8000/api/clear-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        throw new Error('Failed to clear resume');
      }

      toaster.info({
        title: "Success",
        description: "Resume has been cleared successfully.",
        duration: 3000,
        closable: true,
      });
    } catch (error) {
      console.error('Error clearing resume:', error);
      toaster.error({
        title: "Error",
        description: "Failed to clear resume. Please try again.",
        duration: 3000,
        closable: true,
      });
    }
  }

  return (
    <>
      <Box
        as="header"
        width="100%"
        bg="white"
        boxShadow="sm"
        px={6}
        py={3}
        position="sticky"
        top="0"
        zIndex={1000}
      >
        <Flex align="center">
          <Button
            variant="outline"
            colorPalette="blue"
            mr={4}
            onClick={() => navigate('/')}
            size="sm"
          >
            Change Template
          </Button>
          <Image src="/autoresume-logo.png" alt="AutoResume Logo" height="50px" />
          <Text fontSize="2xl" fontWeight="bold">autoResume</Text>
          <Spacer />

          <Button
            colorPalette="purple"
            mr={3}
            onClick={() => navigate('/jobs')}
            size="sm"
          >
            🔍 Find Jobs
          </Button>

          <Button
            variant="ghost"
            colorPalette="gray"
            mr={3}
            onClick={handleDeleteClick}
            aria-label="Clear Resume"
            title="Clear resume"
          >
            <Icon as={FaTrash} boxSize={5} />
          </Button>

          <Button
            variant="ghost"
            colorPalette="gray"
            onClick={handleLoginClick}
            aria-label="Settings"
            title="Settings"
          >
            <Icon as={FaCog} boxSize={5} />
          </Button>
        </Flex>
      </Box>

      {isLoginOpen && (
        <LoginPopup isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      )}
    </>
  );
}
